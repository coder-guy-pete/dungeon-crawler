import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { GET_STORY_SEGMENT, ME, GET_SOUND } from '../graphql/queries';
import { CHOOSE_PATH, RESET_GAME, EQUIP_ITEM, UNEQUIP_ITEM } from '../graphql/mutations';
import { useNavigate } from 'react-router-dom';
import { useAuthService } from '../utils/auth';
import { Box, Card, Button, Flex, Heading, Text, Spinner } from '@chakra-ui/react';
import Inventory from '../components/Inventory';
import Stats from '../components/Stats';
import Equipment from '../components/Equipment';
import { ITEM_DEFINITIONS } from '../config/items';

interface EquipmentData {
    weapon: string | null;
    armor: string | null;
}

function computeEffectiveStats(
    baseStats: Record<string, number>,
    equipment: EquipmentData
): Record<string, number> {
    const result = { ...baseStats };
    for (const slot of ['weapon', 'armor'] as const) {
        const item = equipment[slot];
        if (item) {
            const bonus = ITEM_DEFINITIONS[item]?.statBonus ?? {};
            for (const [stat, val] of Object.entries(bonus)) {
                result[stat] = (result[stat] ?? 0) + val;
            }
        }
    }
    return result;
}

function buildRequirementHint(requirements: { inventory?: Record<string, number>; stats?: Record<string, number> } | null): string {
    if (!requirements) return '';
    const parts: string[] = [];
    if (requirements.inventory) {
        for (const [item, qty] of Object.entries(requirements.inventory)) {
            parts.push(`${qty}x ${item}`);
        }
    }
    if (requirements.stats) {
        for (const [stat, val] of Object.entries(requirements.stats)) {
            parts.push(`${stat} ≥ ${val}`);
        }
    }
    return `Requires: ${parts.join(', ')}`;
}

function Game() {
    const [segmentId, setSegmentId] = useState(0);
    const [isAudioPlaying, setIsAudioPlaying] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const { loading, error, data } = useQuery<{
        getStorySegment: {
            segmentId: number;
            text: string;
            choices: {
                text: string;
                nextSegmentId: number;
                soundEffect: string;
                requirements: { inventory?: Record<string, number>; stats?: Record<string, number> } | null;
            }[];
            backgroundImage: string;
            ending: boolean;
            win: boolean;
            loss: boolean;
        }
    }>(GET_STORY_SEGMENT, { variables: { segmentId } });

    const { loading: meLoading, error: meError, data: meData } = useQuery(ME);
    const { loading: soundLoading, error: soundError, refetch: getSoundUrl } = useQuery(GET_SOUND, { variables: { soundQuery: null }, skip: true });
    const [choosePath] = useMutation(CHOOSE_PATH, { refetchQueries: [{ query: ME }] });
    const [resetGame] = useMutation(RESET_GAME);
    const [equipItem] = useMutation(EQUIP_ITEM, { refetchQueries: [{ query: ME }] });
    const [unequipItem] = useMutation(UNEQUIP_ITEM, { refetchQueries: [{ query: ME }] });
    const navigate = useNavigate();
    const authService = useAuthService();

    useEffect(() => {
        if (meData) {
            setSegmentId(meData.me.currentSegmentId);
        }
    }, [meData]);

    if (loading || meLoading || soundLoading) return (
        <Flex background="blackAlpha.900" justifyContent="center" alignItems="center" height="100vh">
            <Text>Loading Content...</Text>
            <Spinner size="xl" />
        </Flex>
    );

    if (error || meError || soundError) return <p>Error: {error?.message || meError?.message || soundError?.message}</p>;

    const equipment: EquipmentData = meData?.me?.equipment ?? { weapon: null, armor: null };
    const baseStats: Record<string, number> = meData?.me?.stats ?? {};
    const effectiveStats = computeEffectiveStats(baseStats, equipment);

    const handleChoice = async (choiceIndex: number) => {
        try {
            // Capture ending flag from the CURRENT segment before the choice is processed
            const isEndingSegment = data?.getStorySegment?.ending ?? false;

            const { data: choiceData } = await choosePath({ variables: { segmentId, choiceIndex } });
            const soundEffect = data?.getStorySegment.choices[choiceIndex]?.soundEffect;

            if (soundEffect) {
                setIsAudioPlaying(true);
                const { data: fetchedSoundData } = await getSoundUrl({ soundQuery: soundEffect });

                if (fetchedSoundData) {
                    const audio = new Audio(fetchedSoundData.getSound.url);
                    audio.currentTime = 0;
                    audio.play();

                    setTimeout(() => {
                        audio.pause();
                        setSegmentId(choiceData.choosePath.segmentId);
                        setIsAudioPlaying(false);
                        if (isEndingSegment) {
                            handleResetGame();
                        }
                    }, 4000);
                }
            } else {
                setSegmentId(choiceData.choosePath.segmentId);
                setIsAudioPlaying(false);
                if (isEndingSegment) {
                    handleResetGame();
                }
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleResetGame = async () => {
        try {
            await resetGame();
            setSegmentId(0);
        } catch (err) {
            console.error(err);
        }
    };

    const handleEquip = async (itemName: string) => {
        try {
            await equipItem({ variables: { itemName } });
        } catch (err) {
            console.error(err);
        }
    };

    const handleUnequip = async (slot: string) => {
        try {
            await unequipItem({ variables: { slot } });
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        authService.logout();
        navigate('/');
    };

    return (
        <Box background="blackAlpha.900">
            <Flex
                data-testid="game-background"
                background={`url('${data?.getStorySegment?.backgroundImage}') no-repeat center center`}
                w="100vw" h="100vh" direction="column" justifyContent="flex-end" alignItems="center" padding={6}>
                <Card.Root
                    size="lg"
                    width={['90%', '80%', '70%', '60%']}
                    opacity={isHovered ? 0.9 : 0.6}
                    onMouseOver={() => setIsHovered(true)}
                    onMouseOut={() => setIsHovered(false)}
                    tabIndex={0}>
                    <Card.Body gap={4} backgroundColor="wheat">
                        <Heading size="2xl">Dungeon Crawler</Heading>
                        {data?.getStorySegment && (
                            <Box>
                                <Text fontSize="md">{data.getStorySegment.text}</Text>
                                <Flex direction="column" gap={4} justifyContent="space-between" mt={4}>
                                    {data.getStorySegment.choices.map((choice, index) => {
                                        const reqs = choice.requirements;
                                        const meetsInventory = !reqs?.inventory || Object.entries(reqs.inventory).every(
                                            ([item, qty]) => (meData?.me?.inventory?.[item] ?? 0) >= qty
                                        );
                                        const meetsStats = !reqs?.stats || Object.entries(reqs.stats).every(
                                            ([stat, val]) => (effectiveStats[stat] ?? 0) >= val
                                        );
                                        const meetsReqs = meetsInventory && meetsStats;
                                        const hint = !meetsReqs ? buildRequirementHint(reqs) : undefined;

                                        return (
                                            <Button
                                                key={index}
                                                w="fit-content"
                                                whiteSpace="normal"
                                                onClick={() => handleChoice(index)}
                                                disabled={isAudioPlaying || !meetsReqs}
                                                opacity={meetsReqs ? 1 : 0.4}
                                                title={hint}
                                            >
                                                {choice.text}
                                                {hint && (
                                                    <Text as="span" fontSize="xs" ml={2} color="gray.600">
                                                        [{hint}]
                                                    </Text>
                                                )}
                                            </Button>
                                        );
                                    })}
                                </Flex>
                                {meData?.me && (
                                    <Box display="flex" flexDirection="column" justifyContent="center" gap={4} mt={4}>
                                        <Box display="flex" justifyContent="space-between" gap={4}>
                                            <Flex direction="column" gap={2} mt={4} w="40%">
                                                <Inventory
                                                    inventory={meData?.me?.inventory ?? {}}
                                                    equipment={equipment}
                                                    onEquip={handleEquip}
                                                />
                                            </Flex>
                                            <Flex direction="column" gap={2} mt={4} w="25%">
                                                <Equipment
                                                    equipment={equipment}
                                                    onUnequip={handleUnequip}
                                                />
                                            </Flex>
                                            <Flex direction="column" gap={2} mt={4}>
                                                <Stats stats={baseStats} effectiveStats={effectiveStats} />
                                            </Flex>
                                        </Box>
                                        <Flex gap={4} align="center" justifyContent="space-between" borderTop="dashed 1px" borderColor="blackAlpha.600" pt={4} pl={4} pr={4}>
                                            <Button w="fit-content" variant="surface" colorPalette="red" onClick={handleLogout}>Log Out</Button>
                                            <Flex gap={4} border="solid 1px" borderColor="blackAlpha.600" p={2} borderRadius="md">
                                                <Text>Wins: {meData?.me?.wins}</Text>
                                                <Text> | </Text>
                                                <Text>Losses: {meData?.me?.losses}</Text>
                                            </Flex>
                                        </Flex>
                                    </Box>
                                )}
                            </Box>
                        )}
                    </Card.Body>
                </Card.Root>
            </Flex>
        </Box>
    );
}

export default Game;
