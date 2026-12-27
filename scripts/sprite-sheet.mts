// npx tsx scripts/sprite-sheet.mts <out.png>: every sprite on one page, for eyeballing.
import sharp from 'sharp';
import { PALETTE } from '../client/src/sprites/palette';
import { CHARACTERS, character, hero, HERO_GEAR_IDS, breathe, type Grid } from '../client/src/sprites/characters';
import { ICONS } from '../client/src/sprites/icons';

const SLOT: Record<string, string> = {
    'sharp-stone': 'weapon', 'iron-bar': 'weapon', 'guards-sword': 'weapon', 'hunters-dagger': 'weapon',
    'leather-shield': 'offhand', lantern: 'offhand', 'chain-hauberk': 'armor', 'guards-livery': 'armor', 'travellers-cloak': 'armor',
    'signet-ring': 'trinket', 'wrens-token': 'trinket', 'bent-coin': 'trinket',
};
const people: Grid[] = [
    hero(), breathe(hero()), ...HERO_GEAR_IDS.map((id) => hero({ [SLOT[id]]: id })),
    hero({ armor: 'chain-hauberk', weapon: 'guards-sword', offhand: 'leather-shield' }), hero({ armor: 'travellers-cloak', weapon: 'hunters-dagger', offhand: 'lantern' }),
    ...CHARACTERS.map(character),
];
const icons = Object.values(ICONS).map((rows) => rows.map((r) => [...r]));
const cols = 8, scale = 5, cell = 34;
const peopleRows = Math.ceil(people.length / cols);
const W = cols * cell, H = peopleRows * cell + Math.ceil(icons.length / 15) * 18;
const px = Buffer.alloc(W * H * 3, 0x55);
const draw = (g: string[][], ox: number, oy: number) => g.forEach((row, y) => row.forEach((c, x) => {
    if (c === '.') return;
    const n = parseInt(PALETTE[c].slice(1), 16);
    px.set([n >> 16, (n >> 8) & 255, n & 255], ((oy + y) * W + ox + x) * 3);
}));
people.forEach((g, i) => draw(g, (i % cols) * cell + 1, Math.floor(i / cols) * cell + 1));
icons.forEach((g, i) => draw(g, (i % 15) * 18 + 1, peopleRows * cell + Math.floor(i / 15) * 18 + 1));
await sharp(px, { raw: { width: W, height: H, channels: 3 } }).resize(W * scale, H * scale, { kernel: 'nearest' }).png().toFile(process.argv[2]);
