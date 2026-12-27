import { Flex, Heading, Text, Icon, Button } from '@chakra-ui/react';
import { GiBroadsword, GiVikingShield, GiChopsticks } from 'react-icons/gi';
import { ITEM_DEFINITIONS } from '../config/items';

interface EquipmentProps {
    equipment: { weapon: string | null; armor: string | null };
    onUnequip: (slot: string) => void;
}

const itemIcons: Record<string, React.ReactElement> = {
    'Sword':          <Icon as={GiBroadsword} color="blue.700" />,
    'Metal Bar':      <Icon as={GiChopsticks} color="gray.700" />,
    'Leather Shield': <Icon as={GiVikingShield} color="chocolate" />,
};

function EquipmentSlotRow({
    label,
    item,
    slot,
    onUnequip,
}: {
    label: string;
    item: string | null;
    slot: string;
    onUnequip: (slot: string) => void;
}) {
    const def = item ? ITEM_DEFINITIONS[item] : null;
    const bonusText = def?.statBonus
        ? Object.entries(def.statBonus).map(([s, v]) => `+${v} ${s}`).join(', ')
        : null;

    return (
        <Flex align="center" gap={2} py={1}>
            <Text fontWeight="semibold" minW="52px">{label}:</Text>
            {item ? (
                <>
                    {itemIcons[item] ?? null}
                    <Flex direction="column" flex={1}>
                        <Text fontSize="sm">{item}</Text>
                        {bonusText && (
                            <Text fontSize="xs" color="green.700">{bonusText}</Text>
                        )}
                    </Flex>
                    <Button size="xs" variant="outline" colorPalette="red" onClick={() => onUnequip(slot)}>
                        Remove
                    </Button>
                </>
            ) : (
                <Text fontSize="sm" color="gray.500" fontStyle="italic">(empty)</Text>
            )}
        </Flex>
    );
}

function Equipment({ equipment, onUnequip }: EquipmentProps) {
    return (
        <Flex direction="column" gap={1}>
            <Heading size="lg">Equipped:</Heading>
            <EquipmentSlotRow label="Weapon" item={equipment.weapon} slot="weapon" onUnequip={onUnequip} />
            <EquipmentSlotRow label="Armor"  item={equipment.armor}  slot="armor"  onUnequip={onUnequip} />
        </Flex>
    );
}

export default Equipment;
