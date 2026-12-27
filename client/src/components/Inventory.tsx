import { Flex, Heading, Text, Icon, Button, Badge } from '@chakra-ui/react';
import { GiBroadsword, GiVikingShield, GiStonePile, GiSkeletonKey, GiLockpicks, GiPowder, GiFlintSpark, GiChopsticks } from 'react-icons/gi';
import { PiCoinsBold } from 'react-icons/pi';
import { RiToolsLine } from 'react-icons/ri';
import { ITEM_DEFINITIONS } from '../config/items';

interface InventoryProps {
    inventory: Record<string, number>;
    equipment: { weapon: string | null; armor: string | null };
    onEquip: (itemName: string) => void;
}

const inventoryIcons: Record<string, React.ReactElement> = {
    'Master Key':      <Icon as={GiSkeletonKey} color="yellow.800" />,
    'Sword':           <Icon as={GiBroadsword} color="blue.700" />,
    'Leather Shield':  <Icon as={GiVikingShield} color="chocolate" />,
    'Coins':           <Icon as={PiCoinsBold} color="yellow.800" />,
    'Sharp Stone':     <Icon as={GiStonePile} color="gray.600" />,
    'Lockpicks':       <Icon as={GiLockpicks} color="yellow.800" />,
    'Black Powder':    <Icon as={GiPowder} />,
    'Flint and Steel': <Icon as={GiFlintSpark} color="gray.500" />,
    'Metal Bar':       <Icon as={GiChopsticks} color="gray.700" />,
    "Guard's Key":     <Icon as={GiSkeletonKey} color="yellow.800" />,
    'Crude Tools':     <Icon as={RiToolsLine} color="gray.500" />,
};

const typeHints: Record<string, string> = {
    consumable: 'single use',
    breakable:  'fragile',
    key:        'key item',
};

function Inventory({ inventory, equipment, onEquip }: InventoryProps) {
    if (!inventory || typeof inventory !== 'object' || Object.keys(inventory).length === 0) {
        return (
            <Flex direction="column" gap={2}>
                <Heading size="lg">Inventory:</Heading>
            </Flex>
        );
    }

    return (
        <Flex direction="column" gap={2}>
            <Heading size="lg">Inventory:</Heading>
            <Flex direction="column" gap={2}>
                {Object.keys(inventory).map((item, index) => {
                    const def = ITEM_DEFINITIONS[item];
                    const hint = def ? typeHints[def.type] : undefined;
                    const isEquippable = def?.type === 'equipment';
                    const isEquipped = equipment.weapon === item || equipment.armor === item;

                    return (
                        <Flex key={index} align="center" gap={2} wrap="wrap">
                            {inventoryIcons[item] ?? null}
                            <Text>
                                {item} ({inventory[item]})
                            </Text>
                            {hint && (
                                <Badge size="sm" colorPalette="gray" variant="subtle">{hint}</Badge>
                            )}
                            {isEquippable && !isEquipped && (
                                <Button size="xs" variant="outline" onClick={() => onEquip(item)}>
                                    Equip
                                </Button>
                            )}
                            {isEquippable && isEquipped && (
                                <Badge size="sm" colorPalette="green" variant="subtle">equipped</Badge>
                            )}
                        </Flex>
                    );
                })}
            </Flex>
        </Flex>
    );
}

export default Inventory;
