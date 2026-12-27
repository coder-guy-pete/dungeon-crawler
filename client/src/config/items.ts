export type ItemType = 'equipment' | 'consumable' | 'breakable' | 'key' | 'misc';

export interface ItemDefinition {
    type: ItemType;
    slot?: 'weapon' | 'armor';
    statBonus?: Record<string, number>;
    description: string;
}

export const ITEM_DEFINITIONS: Record<string, ItemDefinition> = {
    'Sword':           { type: 'equipment', slot: 'weapon', statBonus: { Strength: 3, Dexterity: 1 }, description: 'A sturdy iron sword' },
    'Metal Bar':       { type: 'equipment', slot: 'weapon', statBonus: { Strength: 2 },               description: 'Heavy improvised weapon' },
    'Leather Shield':  { type: 'equipment', slot: 'armor',  statBonus: { HP: 5 },                     description: 'Worn but reliable' },
    'Sharp Stone':     { type: 'breakable',                                                             description: 'Useful but fragile' },
    'Crude Tools':     { type: 'breakable',                                                             description: 'Will not last long' },
    'Lockpicks':       { type: 'breakable',                                                             description: 'Proper picks — more reliable' },
    'Black Powder':    { type: 'consumable',                                                            description: 'Single-use explosive' },
    'Flint and Steel': { type: 'consumable',                                                            description: 'Sparks a flame' },
    'Coins':           { type: 'misc',                                                                  description: 'Stolen coin' },
    'Master Key':      { type: 'key',                                                                   description: 'Opens the castle inner doors' },
    "Guard's Key":     { type: 'key',                                                                   description: 'Snatched from a belt' },
};
