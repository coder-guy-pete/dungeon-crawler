import type { ItemDef } from './types.js';

export const ITEMS: Record<string, ItemDef> = {
    // Weapons
    'sharp-stone': {
        name: 'Sharp Stone', kind: 'gear', slot: 'weapon', fragile: true,
        bonus: { fight: 1, tinker: 2 },
        description: 'A sliver of the cell wall that fits your palm.',
        perk: 'Shatters if a check it helps with fails.',
    },
    'iron-bar': {
        name: 'Iron Bar', kind: 'gear', slot: 'weapon',
        bonus: { fight: 2, force: 4, sneak: -1 },
        description: 'A leg of your own cot. Doors fear it more than men do.',
    },
    'guards-sword': {
        name: "Guard's Sword", kind: 'gear', slot: 'weapon',
        bonus: { fight: 5, sneak: -2, talk: -1 },
        description: 'Castle steel. Nobody relaxes around it.',
    },
    'hunters-dagger': {
        name: "Hunter's Dagger", kind: 'gear', slot: 'weapon',
        bonus: { fight: 3, sneak: 1, tinker: 1 },
        description: 'Slim, black and quiet, like the man who carried it.',
    },
    // Off-hand
    'leather-shield': {
        name: 'Leather Shield', kind: 'gear', slot: 'offhand', block: 2,
        bonus: { fight: 1, move: -1 },
        description: 'Boiled hide over oak, scarred by better fights than this.',
    },
    'lantern': {
        name: 'Lantern', kind: 'gear', slot: 'offhand',
        bonus: { notice: 3, sneak: -2 },
        description: 'A shuttered watch lantern, still warm.',
        perk: 'Reveals things hidden in the dark.',
    },
    // Armor
    'chain-hauberk': {
        name: 'Chain Hauberk', kind: 'gear', slot: 'armor', block: 3,
        bonus: { sneak: -3, move: -2 },
        description: 'Forty pounds of not dying, ringing at every step.',
    },
    'guards-livery': {
        name: "Guard's Livery", kind: 'gear', slot: 'armor', block: 1,
        bonus: { talk: 1 },
        description: "The Regent's grey and orange. It almost fits.",
        perk: 'Guards take you for one of their own. So do prisoners.',
    },
    'travellers-cloak': {
        name: "Traveller's Cloak", kind: 'gear', slot: 'armor',
        bonus: { sneak: 3 },
        description: 'The color of bad weather. Eyes slide off it.',
    },
    // Trinkets
    'signet-ring': {
        name: 'Signet Ring', kind: 'gear', slot: 'trinket',
        bonus: { talk: 1 },
        description: 'A heron in black stone: the seal of Regent Vane.',
        perk: "Wear it where the Regent's name carries weight.",
    },
    'wrens-token': {
        name: "Wren's Token", kind: 'gear', slot: 'trinket',
        bonus: { move: 1 },
        description: 'A bird carved from a spoon handle by someone with time.',
        perk: 'Wear it, and people who love her will trust you.',
    },
    'bent-coin': {
        name: 'Bent Coin', kind: 'gear', slot: 'trinket',
        description: 'It lands on its edge more often than it should.',
        perk: 'Luck re-rolls gain +3, and each chapter brings extra Luck.',
    },
    // Satchel
    'bandage': { name: 'Bandage', kind: 'use', heal: 6, description: 'Clean linen, tightly rolled.' },
    'lockpicks': { name: 'Lockpicks', kind: 'misc', description: 'Real ones. Your fingers remember them before you do.' },
    'black-powder': { name: 'Black Powder', kind: 'misc', description: 'One cask-worth of argument, with flint and steel.' },
    'coins': { name: 'Coins', kind: 'misc', description: "The kingdom's other language." },
    'master-key': { name: 'Master Key', kind: 'key', description: 'Opens every inner door in the undercroft.' },
    'ledger': { name: 'The Ledger', kind: 'key', description: 'Household accounts of Regent Vane. People have died of it.' },
};

export const SLOTS = ['weapon', 'offhand', 'armor', 'trinket'] as const;
