import { Flex, Heading, Text, Icon } from '@chakra-ui/react';
import { GiStrongMan, GiClover, GiCharm } from 'react-icons/gi';
import { GrSwift } from 'react-icons/gr';
import { FaHeart, FaHatWizard } from 'react-icons/fa';

interface StatsProps {
    stats: Record<string, number>;
    effectiveStats?: Record<string, number>;
}

const statsIcons: Record<string, React.ReactElement> = {
    HP:        <Icon as={FaHeart} color="red" />,
    Strength:  <Icon as={GiStrongMan} size="md" color="red.800" />,
    Dexterity: <Icon as={GrSwift} color="green.800" />,
    Wisdom:    <Icon as={FaHatWizard} color="blue" />,
    Charm:     <Icon as={GiCharm} color="pink.500" />,
    Luck:      <Icon as={GiClover} color="green" />,
};

function Stats({ stats, effectiveStats }: StatsProps) {
    if (!stats || typeof stats !== 'object' || Object.keys(stats).length === 0) {
        return (
            <Flex direction="column" gap={2}>
                <Heading size="lg">Stats:</Heading>
            </Flex>
        );
    }

    return (
        <Flex direction="column" gap={2}>
            <Heading size="lg">Stats:</Heading>
            <Flex direction="column" gap={1}>
                {Object.keys(stats).map((stat, index) => {
                    const base = stats[stat];
                    const effective = effectiveStats?.[stat] ?? base;
                    const bonus = effective - base;

                    return (
                        <Flex key={index} align="center" gap={2}>
                            {statsIcons[stat] ?? null}
                            <Text>
                                {stat} ({effective})
                            </Text>
                            {bonus > 0 && (
                                <Text fontSize="xs" color="green.700" fontWeight="bold">
                                    +{bonus}
                                </Text>
                            )}
                        </Flex>
                    );
                })}
            </Flex>
        </Flex>
    );
}

export default Stats;
