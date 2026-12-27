import { PALETTE } from './palette';

/**
 * Characters are 32x32 and face the reader. Because they are nearly symmetrical, body parts are drawn as
 * the left half only (16 columns) and mirrored. Digits stand for colors that each character fills in:
 * 1-3 clothes (dark to light), 4-6 skin, 7-8 hair, 9 belt or trim.
 */
export interface Layer { x: number; y: number; rows: string[]; mirror?: boolean; colors?: Record<string, string> }
export type Grid = string[][];

const half = (y: number, rows: string[]): Layer => ({ x: 0, y, rows, mirror: true });
const at = (x: number, y: number, rows: string[]): Layer => ({ x, y, rows });

const HEAD = half(3, [
    '...........kkkkk',
    '..........k45555',
    '..........k55555',
    '..........k56666',
    '..........k56666',
    '..........k56k66',
    '..........k56k66',
    '..........k56666',
    '...........k5664',
    '...........kk555',
    '............k445',
]);
const HAIR_SHORT = half(2, [
    '............kkkk',
    '..........kk8888',
    '..........k88888',
    '.........k878888',
    '.........k778877',
    '.........k77.7..',
    '..........k7....',
]);
const HAIR_LONG = half(2, [
    '............kkkk',
    '..........kk8888',
    '.........k888888',
    '.........k878888',
    '.........k778777',
    '.........k77....',
    '.........k77....',
    '.........k77....',
    '.........k77....',
    '.........k777...',
    '.........k777k..',
    '..........k77k..',
]);
const STUBBLE = half(3, [
    '...........kkkkk',
    '..........k77777',
    '..........k75555',
]);
const BEARD = half(9, [
    '..........k7....',
    '..........k77777',
    '...........k7744',
    '...........kk777',
    '............kk77',
]);
const HELMET = half(1, [
    '.............kkk',
    '...........kkGll',
    '..........kgGGll',
    '.........kgGGGGl',
    '.........kgGGGGG',
    '.........kgggggg',
    '.........kgGk...',
    '.........kgGk...',
    '.........kgGk...',
    '..........kgk...',
]);
const HOOD = half(1, [
    '.............kkk',
    '...........kk222',
    '..........k22233',
    '.........k222222',
    '.........k22kkkk',
    '........k122k...',
    '........k12k....',
    '........k12k....',
    '........k12k....',
    '........k12k....',
    '........k122k...',
    '........k1122k..',
    '.........k1122kk',
]);

const ARMS_AND_TUNIC = half(13, [
    '.........kkk2223',
    '........k1222233',
    '........k1222223',
    '.......k12k12222',
    '.......k12k12222',
    '.......k12k12222',
    '.......k45k12222',
    '.......k56k99999',
    '.......k56k12222',
    '........kkk12212',
]);
const LEGS = half(22, [
    '..........k11222',
    '..........k11222',
    '..........k1122k',
    '..........k112k.',
    '..........k112k.',
    '..........k112k.',
]);
const FEET_BARE = half(28, [
    '..........k45k..',
    '.........k556k..',
    '.........kkkkk..',
]);
const BOOTS = half(27, [
    '..........kbBk..',
    '..........kbBk..',
    '.........kbBBk..',
    '.........kkkkk..',
]);
const ROBE = half(13, [
    '.........kkk2223',
    '........k1222233',
    '.......k12222223',
    '.......k12k12222',
    '.......k12k12222',
    '.......k12k12222',
    '......k122k12222',
    '......k455k99999',
    '.......kkkk12222',
    '.........k112222',
    '.........k112222',
    '.........k112222',
    '........k1112222',
    '........k1112222',
    '........k1112222',
    '.......k11112222',
    '.......k11111222',
    '.......kkkkkkkkk',
]);
const BREASTPLATE = half(13, [
    '........kkkkggGG',
    '.......kGGgkGGll',
    '.......kGlGkGGGl',
    '........kkkkgGGG',
    '...........kgGGG',
    '...........kggGG',
]);

const SKIN = { pale: { 4: 'S', 5: 'y', 6: 's' }, tan: { 4: 'p', 5: 'S', 6: 'y' }, dark: { 4: 'b', 5: 'B', 6: 'p' } };

interface Look { layers: Layer[]; colors: Record<string, string> }

const HERO_COLORS = { 1: 'a', 2: 'A', 3: 'h', ...SKIN.tan, 7: 'b', 8: 'B', 9: 'b' };

const guardLook = (colors: Record<string, string>, extra: Layer[] = []): Look => ({
    layers: [LEGS, BOOTS, ARMS_AND_TUNIC, BREASTPLATE, HEAD, HELMET, ...extra],
    colors: { 1: 'n', 2: 'g', 3: 'o', ...SKIN.pale, 9: 'o', ...colors },
});

const SPEAR = at(4, 3, [
    '..k..', '.klk.', 'kGlGk', 'kGlGk', '.klk.', '.kok.',
    ...Array(20).fill('.ktk.'), '..k..',
]);

const LOOKS: Record<string, Look> = {
    guard: guardLook({}, [SPEAR]),
    hale: {
        layers: [LEGS, BOOTS, ARMS_AND_TUNIC, BREASTPLATE, HEAD, HAIR_SHORT, half(9, [
            '................',
            '............kwww',
            '............7kww',
        ]), at(21, 20, ['.kYk.', 'kY.Yk', '.kYk.', '..Y..', '..YY.', '..Y..', '..YY.'])],
        colors: { 1: 'n', 2: 'g', 3: 'o', ...SKIN.pale, 7: 'r', 8: 'o', 9: 'O' },
    },
    wren: {
        layers: [LEGS, FEET_BARE, ARMS_AND_TUNIC, HEAD, STUBBLE, at(6, 15, ['.k.', 'klk', 'klk', 'ktk', 'ktk', 'ktk', 'ktk'])],
        colors: { 1: 'e', 2: 'E', 3: 'h', ...SKIN.dark, 7: 'K', 9: 'b' },
    },
    nan: {
        layers: [ROBE, HEAD, HAIR_LONG, half(12, ['.........kkhhhhh', '........khhhhhhh', '.......khhhkhhhh', '........kkk.khhh', '.............khh'])],
        colors: { 1: 'n', 2: 'g', 3: 'G', ...SKIN.pale, 7: 'G', 8: 'l', 9: 'g' },
    },
    queen: {
        layers: [ROBE, HEAD, HAIR_LONG, half(0, ['............k..k', '...........kYkkY', '...........kYYYY', '...........kOOOR'])],
        colors: { 1: 'v', 2: 'V', 3: 'Y', ...SKIN.pale, 7: 'G', 8: 'l', 9: 'O' },
    },
    prisoner: {
        layers: [LEGS, FEET_BARE, ARMS_AND_TUNIC, HEAD, HAIR_SHORT, BEARD],
        colors: { 1: 'b', 2: 'a', 3: 'A', ...SKIN.pale, 7: 'K', 8: 'n', 9: 'K' },
    },
    marrec: {
        layers: [ROBE, half(26, ['..........kkbbkk']), HEAD, half(0, [
            '...........kkkkk',
            '..........kKnnnn',
            '..........kKnnnn',
            '..........krrrrr',
            '.......kkkkKKKKK',
            '......knnnnnnnnn',
            '.......kkkkkkkkk',
        ]), half(10, ['..........k77777', '...........k7747']), at(22, 16, ['.k.', 'klk', 'klk', 'klk', 'kOk', 'kbk'])],
        colors: { 1: 'k', 2: 'K', 3: 'n', ...SKIN.pale, 7: 'n', 9: 'r' },
    },
    isolde: {
        layers: [ROBE, HEAD, half(6, ['..........k7....', '..........k77...']), HOOD],
        colors: { 1: 'u', 2: 'U', 3: 'c', ...SKIN.dark, 7: 'K', 9: 'u' },
    },
    tobin: {
        layers: [LEGS, BOOTS, ARMS_AND_TUNIC, half(15, ['............kBBB', '...........kBttt', '...........kBttt', '...........kBttt', '...........kBttt', '...........kBttt', '...........kBttt', '...........kBttt', '...........kBttt', '............kkkk']),
            HEAD, STUBBLE, BEARD, at(3, 15, ['kkkkkk', 'kGGGlk', 'kgGGGk', 'kkktkk', '..ktk.', '..ktk.', '..ktk.', '..ktk.', '..ktk.'])],
        colors: { 1: 'r', 2: 'R', 3: 'o', ...SKIN.tan, 7: 'r', 8: 'o', 9: 'b' },
    },
    maud: {
        layers: [ROBE, half(16, ['............khhh', '............khww', '............khww', '............khww', '............khww', '............khww', '............khww', '............khww', '............khww']),
            HEAD, HAIR_SHORT, half(0, ['.............kkk', '............kll8', '............klll'])],
        colors: { 1: 'r', 2: 'R', 3: 'm', ...SKIN.pale, 7: 'G', 8: 'l', 9: 'h' },
    },
    vane: {
        layers: [ROBE, HEAD, HAIR_SHORT, BEARD, half(13, ['........kkwwkwOO', '.......kwwkwkwwO', '........kkkkkkwO']), at(15, 17, ['Oo', 'oO', 'Oo'])],
        colors: { 1: 'r', 2: 'o', 3: 'O', ...SKIN.pale, 7: 'n', 8: 'g', 9: 'Y' },
    },
};

/** Drawn whole rather than assembled. */
const PROPS: Record<string, Layer[]> = {
    pip: [
        { x: 0, y: 8, mirror: true, rows: [
            '............kkkk', '...........ktttt', '..........ktyttt', '........kkkttttt', '.......ktkkBtBBB', '.......ktkksssss', '.........kksskss', '..........ksskss', '..........kyssss', '...........kyssy', '...........kkyyy',
            '..........kkUUcc', '.........kUUUUUc', '........kukUUUUU', '........kykUUUUU', '.........kkUUUUU', '..........kuUUUU', '.........kuuUUUU', '.........kkkkkkk', '...........kyk..', '...........kyk..', '..........kbbk..', '..........kkkk..',
        ] },
    ],
    rat: [at(5, 20, [
        '.....kk...............',
        '....kSSkkkkkkkk.......',
        '...kkSmkgggggggkk.....',
        '..kggkkgggGGGgggGk....',
        '.kggRggggGGGGGgggGk...',
        'kmggggggggGGGgggggk...',
        '.kwkkggggggggggggggk..',
        '..kk.kgggkkkgggggggkkk',
        '.....kSkSk..kkkSkSkSSS',
        '.....kkkkk....kkkkkkkk',
    ])],
    campfire: [at(5, 14, [
        '..........kk..........',
        '.........kRk..........',
        '.........kRRk..k......',
        '......k..kRoRkkRk.....',
        '.....kRk.kRooRRRk.....',
        '.....kRRkRRoOoRRk.....',
        '.....kRoRRoOOooRRk....',
        '....kRRooooOYOooRk....',
        '....kRoOOooYYOOoRk....',
        '....kRoOYYOYwYOoRk....',
        '....kRooYwYwwYOoRk....',
        '..kkkkRoOYwwYOoRkkkk..',
        '.kbBBtkkkoYYokkktBBbk.',
        'kbBtttBBbkkkkbBBtttBbk',
        '.kkbbBBBBttBBBBBbbkk..',
        '...kkkkkkkkkkkkkkk....',
    ])],
};

/** What the hero is wearing, drawn over the prison rags. */
const HERO_GEAR: Record<string, Layer[]> = {
    'chain-hauberk': [half(13, [
        '........kkkGlGlG', '.......kgGlGlGlG', '.......kGlGlGlGl', '.......kgGklGlGl', '.......kGlkGlGlG', '.......kgGklGlGl', '.......k45kGlGlG',
        '.......k56kbbbbb', '.......k56kGlGlG', '........kkklGlGl', '..........kGlGlG', '..........kgGgGg',
    ]), BOOTS, half(1, ['............kkkk', '..........kkGlGl', '.........kGlGlGl', '.........klGlGlG', '.........kGlkkkk', '.........klG....', '.........kGl....', '.........klG....', '.........kGl....', '.........klGk...', '..........kGlk..', '..........klGlkk'])],
    'guards-livery': [half(13, [
        '.........kkkggoo', '........kngggooo', '........kngggooO', '.......kngknggoo', '.......kngknggoo', '.......koOknggoo', '.......k45knggoo',
        '.......k56kOOOOO', '.......k56knggoo', '........kkknggoo', '..........knnggg',
    ]), BOOTS],
    'travellers-cloak': [{ ...HOOD, colors: { 1: 'e', 2: 'a', 3: 'A' } }, { ...half(13, [
        '.......kkk112222', '......k1122k1223', '......k122k.k12Y', '.....k1122k..kk.', '.....k122k......', '.....k122k......', '.....k122k......', '.....k122k......', '.....k122k......',
        '.....k1222k.....', '....k11222k.....', '....k11222k.....', '....k11222k.....', '....k11222k.....', '....k112222k....', '....kkkkkkkk....',
    ]), colors: { 1: 'e', 2: 'a', 3: 'A' } }],
    'sharp-stone': [at(4, 13, ['...kk', '..kwk', '.kwlk', '.klGk', 'kwlGk', 'klGgk', '.kGk.', '..k..'])],
    'iron-bar': [at(5, 8, ['.kkk.', '.kGk.', ...Array(13).fill('.kGgk'), '.kbk.', '.kgk.', '.kkk.'])],
    'guards-sword': [at(5, 5, ['..k..', '.klk.', ...Array(11).fill('.kwGk'), 'kOOOk', '.kbk.', '.kbk.', '.kOk.', '..k..'])],
    'hunters-dagger': [at(5, 11, ['..k..', '.kGk.', '.kGk.', '.kGk.', '.kGk.', '.kGk.', 'kRRRk', '.kKk.', '.kKk.', '..k..'])],
    'leather-shield': [at(20, 14, [
        '...kkkk...', '.kkttttkk.', '.kttBBttk.', 'kttBttBttk', 'ktBtGGtBtk', 'ktBGllGBtk', 'ktBGllGBtk', 'ktBtGGtBtk', 'kttBttBtBk', '.kttBBtBk.', '.kkBBBBkk.', '...kkkk...',
    ])],
    'lantern': [at(21, 17, [
        '..kkk..', '.k...k.', '.kkkkk.', '.kOOOk.', 'kbYwYbk', 'kbYwYbk', 'kbOYObk', '.kkkkk.',
    ])],
    'signet-ring': [at(23, 20, ['Y', 'k'])],
    'wrens-token': [at(14, 14, ['h..h', '.hh.', '.tt.'])],
    'bent-coin': [at(14, 14, ['h..h', '.YY.', '.OY.'])],
};

export const SIZE = 32;

function paint(layers: Layer[], colors: Record<string, string>): Grid {
    const grid: Grid = Array.from({ length: SIZE }, () => Array(SIZE).fill('.'));
    const put = (x: number, y: number, ch: string, fill: Record<string, string>) => {
        const color = fill[ch] ?? ch;
        if (color === '.' || x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
        if (!PALETTE[color]) throw new Error(`No color "${color}"`);
        grid[y][x] = color;
    };
    for (const layer of layers) {
        const fill = { ...colors, ...layer.colors };
        layer.rows.forEach((row, dy) => {
            if (layer.mirror && row.length !== SIZE / 2) throw new Error(`Row "${row}" is ${row.length} wide, not ${SIZE / 2}`);
            [...row].forEach((ch, dx) => {
                put(layer.x + dx, layer.y + dy, ch, fill);
                if (layer.mirror) put(SIZE - 1 - dx, layer.y + dy, ch, fill);
            });
        });
    }
    return grid;
}

/** The second idle frame: everything above the knees settles by one pixel. */
export function breathe(grid: Grid): Grid {
    const knees = 24;
    return grid.map((row, y) => (y === 0 ? Array(SIZE).fill('.') : y <= knees ? grid[y - 1] : row));
}

export const CHARACTERS = [...Object.keys(LOOKS), ...Object.keys(PROPS)];

export function character(id: string): Grid {
    if (PROPS[id]) return paint(PROPS[id], {});
    const look = LOOKS[id];
    if (!look) throw new Error(`No sprite for ${id}`);
    return paint(look.layers, look.colors);
}

/** Order matters: armor under trinkets, trinkets under whatever is in the hands. */
const DRESS_ORDER = ['armor', 'trinket', 'offhand', 'weapon'] as const;

export function hero(gear: Partial<Record<string, string | null>> = {}): Grid {
    const worn = DRESS_ORDER.flatMap((slot) => (gear[slot] ? HERO_GEAR[gear[slot]!] ?? [] : []));
    return paint([LEGS, FEET_BARE, ARMS_AND_TUNIC, HEAD, HAIR_SHORT, ...worn], HERO_COLORS);
}
export const HERO_GEAR_IDS = Object.keys(HERO_GEAR);
