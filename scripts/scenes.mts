// npx tsx scripts/scenes.mts: builds client/public/scenes/*.png in the game palette.
// Rooms in art/source are cropped, shrunk and dithered; the rest are painted here.
// Also writes the sprite manifest that the story tests check against.
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { PALETTE } from '../client/src/sprites/palette';
import { CHARACTERS } from '../client/src/sprites/characters';
import { ICONS } from '../client/src/sprites/icons';

const W = 192, H = 108;
const OUT = 'client/public/scenes';
mkdirSync(OUT, { recursive: true });

const rgb = (c: string) => { const n = parseInt(PALETTE[c].slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const COLORS = Object.keys(PALETTE).map((c) => ({ c, v: rgb(c) }));
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map((r) => r.map((v) => v / 16 - 0.47));

async function save(name: string, cells: string[]) {
    const px = Buffer.alloc(W * H * 3);
    cells.forEach((c, i) => px.set(rgb(c), i * 3));
    await sharp(px, { raw: { width: W, height: H, channels: 3 } }).png({ palette: true }).toFile(`${OUT}/${name}.png`);
}

/** `top` is where the 16:9 window starts, as a share of the spare height; `lift` brightens murky sources. */
async function convert(name: string, file: string, top: number, lift = 1.25) {
    const src = sharp(`art/source/${file}`);
    const { width = 0, height = 0 } = await src.metadata();
    const h = Math.min(height, Math.round((width * H) / W));
    const data = await src.extract({ left: 0, top: Math.round((height - h) * top), width, height: h })
        .resize(W, H, { kernel: 'lanczos3' }).removeAlpha().modulate({ brightness: lift, saturation: 1.15 }).raw().toBuffer();
    const cells: string[] = [];
    for (let i = 0; i < W * H; i++) {
        const t = BAYER[Math.floor(i / W) % 4][(i % W) % 4] * 26;
        const [r, g, b] = [0, 1, 2].map((k) => data[i * 3 + k] + t);
        let best = COLORS[0], least = Infinity;
        for (const color of COLORS) {
            const [cr, cg, cb] = color.v;
            const d = 2 * (r - cr) ** 2 + 4 * (g - cg) ** 2 + 3 * (b - cb) ** 2;
            if (d < least) { least = d; best = color; }
        }
        cells.push(best.c);
    }
    await save(name, cells);
}

class Canvas {
    cells: string[] = Array(W * H).fill('k');
    private seed = 7;
    rand() { this.seed = (this.seed * 1103515245 + 12345) & 0x7fffffff; return this.seed / 0x7fffffff; }
    set(x: number, y: number, c: string) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) this.cells[y * W + x] = c; }
    get(x: number, y: number) { return this.cells[y * W + x]; }
    rect(x: number, y: number, w: number, h: number, c: string) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); }
    box(x: number, y: number, w: number, h: number, c: string, edge = 'k') { this.rect(x, y, w, h, edge); this.rect(x + 1, y + 1, w - 2, h - 2, c); }
    disc(cx: number, cy: number, r: number, c: string, squash = 1) {
        for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + (y * y) / (squash * squash) <= r * r) this.set(cx + x, cy + y, c);
    }
    /** Vertical bands blended with ordered dithering. */
    fade(y: number, h: number, colors: string[], x = 0, w = W) {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
            const t = (j / h) * (colors.length - 1) + BAYER[(y + j) % 4][(x + i) % 4] * 0.9;
            this.set(x + i, y + j, colors[Math.max(0, Math.min(colors.length - 1, Math.round(t)))]);
        }
    }
    bricks(x: number, y: number, w: number, h: number, [gap, dark, mid, light]: string[], bw = 14, bh = 7) {
        this.rect(x, y, w, h, gap);
        for (let row = 0; row * bh < h; row++) for (let col = -1; col * bw < w; col++) {
            const bx = col * bw + (row % 2 ? bw / 2 : 0), c = this.rand() < 0.3 ? dark : mid;
            for (let j = 0; j < bh - 1; j++) for (let i = 0; i < bw - 1; i++) {
                const px = bx + i, py = row * bh + j;
                if (px < 0 || px >= w || py >= h) continue;
                this.set(x + px, y + py, j === 0 && this.rand() < 0.6 ? light : this.rand() < 0.08 ? dark : c);
            }
        }
    }
    floor(y: number, [gap, dark, mid]: string[]) {
        for (let j = y, row = 0; j < H; row++) {
            const h = 4 + row * 2, w = 18 + row * 8;
            for (let x = -((row % 2) * w) / 2; x < W; x += w) {
                this.rect(x, j, w, h, gap);
                this.rect(x + 1, j + 1, w - 1, h - 1, this.rand() < 0.4 ? dark : mid);
            }
            j += h;
        }
    }
    planks(y: number, [gap, dark, mid]: string[]) {
        for (let j = y, row = 0; j < H; row++) {
            const h = 3 + row;
            this.rect(0, j, W, h, row % 2 ? dark : mid); this.rect(0, j, W, 1, gap);
            for (let x = this.rand() * 40; x < W; x += 40 + this.rand() * 30) this.rect(x, j, 1, h, gap);
            j += h;
        }
    }
    /** Lights whatever is already there: each step moves a pixel along the ramp. */
    glow(cx: number, cy: number, r: number, ramp: Record<string, string>) {
        for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
            const px = Math.round(cx + x), py = Math.round(cy + y);
            if (px < 0 || py < 0 || px >= W || py >= H) continue;
            const d = Math.hypot(x, y) / r;
            if (d + BAYER[py % 4][px % 4] * 0.5 > 0.75) continue;
            const c = this.get(px, py);
            if (ramp[c]) this.set(px, py, ramp[c]);
        }
    }
    torch(x: number, y: number) {
        this.rect(x, y, 2, 7, 'B'); this.rect(x - 1, y - 1, 4, 2, 'b');
        this.rect(x - 1, y - 5, 4, 4, 'o'); this.rect(x, y - 7, 2, 5, 'O'); this.rect(x, y - 4, 2, 2, 'Y');
    }
    pine(x: number, base: number, h: number, c: string, edge?: string) {
        for (let j = 0; j < h; j++) {
            const w = ((j % 7) + 3) * 0.45 + (j / h) * h * 0.22;
            for (let i = -w; i <= w; i++) this.set(x + i, base - h + j, edge && i < -w + 1.5 ? edge : c);
        }
        this.rect(x - 1, base, 2, 3, 'b');
    }
    house(x: number, base: number, w: number, h: number, wall: string, roof: string, lit: boolean) {
        this.box(x, base - h, w, h, wall);
        for (let i = 0; i < w / 2 + 3; i++) this.rect(x - 3 + i, base - h - i * 0.9, w + 6 - i * 2, 1, i % 3 ? roof : 'k');
        this.rect(x + 1, base - h / 2, w - 2, 2, 'b'); this.rect(x + w / 2, base - h, 2, h, 'b');
        this.box(x + 4, base - h + 5, 7, 8, lit ? 'Y' : 'n', 'b'); this.rect(x + 7, base - h + 5, 1, 8, 'b');
        this.box(x + w - 12, base - 14, 8, 14, 'B', 'b');
    }
}

const WARM: Record<string, string> = { K: 'b', n: 'a', g: 'A', G: 'h', k: 'K', b: 'B', a: 'A', B: 't', A: 'h', u: 'n' };
const STONE = ['k', 'K', 'n', 'g'];
const paint = async (name: string, draw: (c: Canvas) => void) => { const c = new Canvas(); draw(c); await save(name, c.cells); };

const stars = (c: Canvas, n: number, below: number) => { for (let i = 0; i < n; i++) c.set(c.rand() * W, c.rand() * below, c.rand() < 0.3 ? 'w' : 'G'); };
const castle = (c: Canvas, x: number, base: number, color: string, windows: string) => {
    for (const [dx, w, h] of [[0, 12, 34], [12, 26, 22], [38, 14, 46], [52, 22, 24], [74, 12, 36]]) {
        c.rect(x + dx, base - h, w, h, color);
        for (let i = 0; i < w; i += 4) c.rect(x + dx + i, base - h - 2, 2, 2, color);
        if (w < 20) { c.rect(x + dx + w / 2, base - h + 7, 1, 3, windows); }
    }
};

await paint('title', (c) => {
    c.fade(0, 80, ['k', 'K', 'n', 'u', 'v']); stars(c, 70, 55);
    c.disc(150, 22, 11, 'h'); c.disc(150, 22, 10, 'w'); c.disc(153, 20, 2, 'h'); c.disc(147, 26, 1, 'h');
    c.rect(0, 74, W, 34, 'K');
    for (let x = 0; x < W; x++) c.rect(x, 76 - Math.sin(x / 26) * 5, 1, 40, 'K');
    castle(c, 52, 76, 'k', 'O');
    for (let i = 0; i < 26; i++) c.pine(i * 8 - 2 + c.rand() * 5, 98 + c.rand() * 6, 18 + c.rand() * 18, i % 2 ? 'k' : 'K');
    c.rect(0, 100, W, 8, 'k');
});
await paint('grave', (c) => {
    c.fade(0, 84, ['k', 'k', 'K', 'n']); stars(c, 25, 40);
    for (let i = 0; i < 9; i++) c.pine(i * 24 + c.rand() * 8, 82, 30 + c.rand() * 20, 'K');
    c.rect(0, 82, W, 26, 'K'); c.fade(82, 26, ['e', 'K', 'k']);
    c.rect(80, 44, 32, 46, 'k'); c.disc(96, 46, 16, 'k'); c.rect(82, 46, 28, 44, 'g'); c.disc(96, 46, 14, 'g');
    c.rect(82, 46, 3, 44, 'G'); c.disc(96, 56, 7, 'l'); c.rect(92, 60, 9, 6, 'l'); c.rect(92, 55, 3, 3, 'k'); c.rect(98, 55, 3, 3, 'k');
    c.set(96, 60, 'k'); c.rect(94, 64, 1, 2, 'k'); c.rect(96, 64, 1, 2, 'k'); c.rect(98, 64, 1, 2, 'k');
    c.rect(88, 73, 17, 1, 'n'); c.rect(90, 77, 13, 1, 'n'); c.disc(96, 92, 20, 'b', 0.2);
    c.rect(124, 88, 1, 5, 'E'); c.rect(123, 86, 3, 2, 'R');
});
await paint('forest_road', (c) => {
    c.fade(0, 62, ['K', 'u', 'u', 'U']); stars(c, 30, 30); c.disc(40, 18, 7, 'C'); c.disc(43, 16, 6, 'u');
    for (let i = 0; i < 22; i++) c.pine(i * 9 + c.rand() * 4, 62, 26 + c.rand() * 14, 'n');
    for (let i = 0; i < 14; i++) c.pine(i * 15 + c.rand() * 5, 70, 34 + c.rand() * 14, 'e', 'E');
    c.rect(0, 70, W, 38, 'e');
    for (let i = 0; i < 260; i++) c.set(c.rand() * W, 71 + c.rand() * 37, c.rand() < 0.4 ? 'E' : 'K');
    for (let y = 70; y < H; y++) { const w = 12 + (y - 70) * 2.6, m = 104 - (y - 70) * 0.4; c.rect(m - w / 2, y, w, 1, 'B'); c.rect(m - w / 2, y, 2, 1, 'b'); c.rect(m + w / 2 - 2, y, 2, 1, 'b'); if (y % 3 === 0) c.rect(m - w * 0.2, y, w * 0.12, 1, 't'); }
    c.pine(12, 92, 78, 'k', 'e'); c.pine(182, 94, 84, 'k', 'e'); c.pine(164, 84, 50, 'K', 'e');
});
await paint('ashveil', (c) => {
    c.fade(0, 70, ['u', 'v', 'V', 'o', 'O']); stars(c, 12, 16);
    castle(c, 62, 62, 'v', 'Y'); c.rect(0, 60, W, 12, 'v');
    c.house(-6, 78, 40, 36, 'h', 'r', true); c.house(36, 76, 30, 26, 'A', 'n', false);
    c.house(126, 76, 30, 28, 'h', 'n', true); c.house(158, 78, 42, 40, 'A', 'r', true);
    c.floor(76, ['K', 'a', 'A']);
    c.rect(78, 58, 40, 3, 't'); c.rect(80, 61, 2, 17, 'B'); c.rect(114, 61, 2, 17, 'B'); c.rect(96, 32, 3, 26, 'B'); c.rect(96, 32, 16, 3, 'B'); c.rect(109, 35, 1, 8, 'h'); c.disc(109, 45, 2, 'h'); c.set(109, 45, 'v');
    for (let i = 0; i < 5; i++) c.rect(70 + i * 2, 76 - i * 4, 8, 2, 't');
});
await paint('tavern', (c) => {
    c.rect(0, 0, W, 72, 'b'); for (let x = 0; x < W; x += 12) { c.rect(x, 0, 11, 72, x % 24 ? 'b' : 'B'); c.rect(x + 11, 0, 1, 72, 'k'); }
    c.rect(0, 8, W, 5, 'k'); c.rect(0, 9, W, 3, 't'); for (const x of [28, 92, 156]) { c.rect(x, 0, 5, 72, 'k'); c.rect(x + 1, 0, 3, 72, 't'); }
    c.planks(70, ['k', 'b', 'B']);
    c.bricks(42, 26, 42, 46, ['k', 'n', 'g', 'G'], 10, 5); c.rect(50, 42, 26, 30, 'k');
    c.disc(63, 66, 10, 'r', 0.8); c.disc(63, 66, 8, 'o', 0.9); c.disc(63, 67, 5, 'O'); c.disc(63, 68, 3, 'Y'); c.rect(52, 70, 22, 2, 'b');
    c.rect(106, 24, 42, 2, 't'); c.rect(106, 38, 42, 2, 't');
    for (let i = 0; i < 7; i++) { c.rect(108 + i * 6, 18, 3, 6, 'ERUOVEc'[i]); c.rect(109 + i * 6, 16, 1, 2, 'l'); c.rect(108 + i * 6, 33, 4, 5, i % 2 ? 'G' : 'y'); }
    c.box(104, 54, 48, 22, 'B'); c.rect(102, 52, 52, 3, 't');
    c.box(4, 72, 24, 4, 't'); c.rect(8, 76, 2, 12, 'b'); c.rect(22, 76, 2, 12, 'b'); c.rect(12, 67, 4, 5, 'y'); c.rect(20, 66, 1, 6, 'w'); c.rect(20, 64, 1, 2, 'O');
    c.glow(63, 62, 52, WARM); c.glow(20, 64, 22, WARM);
});
await paint('forge', (c) => {
    c.bricks(0, 0, W, 72, STONE); c.floor(70, ['k', 'K', 'n']);
    for (const [x, hot] of [[18, 1], [126, 0]]) {
        c.bricks(x + 10, 0, 28, 30, ['k', 'n', 'a', 'A'], 10, 5); c.bricks(x, 28, 48, 46, ['k', 'n', 'a', 'A'], 10, 5); c.rect(x + 9, 44, 30, 28, 'k');
        if (hot) { c.disc(x + 24, 68, 14, 'r', 0.6); c.disc(x + 24, 69, 11, 'o', 0.6); c.disc(x + 24, 70, 7, 'Y', 0.5); } else { c.rect(x + 9, 69, 30, 3, 'n'); }
        c.rect(x - 1, 72, 50, 3, 'k');
    }
    for (let i = 0; i < 5; i++) { c.rect(76 + i * 9, 22, 1, 6, 'k'); c.rect(75 + i * 9, 28, 3, 12, 'lGlGl'[i]); c.rect(74 + i * 9, 40, 5, 2, 'O'); } c.rect(72, 20, 46, 2, 'B');
    c.rect(82, 68, 30, 4, 'k'); c.rect(83, 69, 28, 3, 'G'); c.rect(76, 69, 8, 2, 'G'); c.rect(91, 72, 12, 7, 'g'); c.rect(86, 79, 22, 5, 'k'); c.rect(87, 79, 20, 4, 'n');
    c.glow(42, 64, 56, WARM);
});
await paint('throne', (c) => {
    c.bricks(0, 0, W, 72, ['K', 'n', 'g', 'G'], 16, 8); c.floor(68, ['k', 'n', 'g']);
    for (const x of [16, 52, 128, 164]) { c.rect(x, 0, 12, 74, 'k'); c.rect(x + 1, 0, 10, 72, 'G'); c.rect(x + 2, 0, 2, 72, 'l'); c.rect(x + 9, 0, 2, 72, 'g'); c.rect(x - 2, 70, 16, 5, 'k'); c.rect(x - 1, 71, 14, 3, 'G'); }
    for (const x of [33, 145]) { c.rect(x, 12, 14, 38, 'k'); c.rect(x + 1, 13, 12, 34, 'o'); c.rect(x + 1, 13, 12, 3, 'O'); c.disc(x + 6, 28, 3, 'k'); c.rect(x + 8, 22, 1, 6, 'k'); c.rect(x + 5, 31, 1, 6, 'k'); c.rect(x + 7, 31, 1, 6, 'k'); }
    c.rect(76, 4, 40, 42, 'k'); for (let i = 0; i < 4; i++) c.fade(6, 38, ['Y', 'O', 'o'], 78 + i * 9, 8); c.rect(78, 22, 36, 1, 'k');
    for (let y = 70; y < H; y++) { const w = 26 + (y - 70) * 1.5; c.rect(96 - w / 2, y, w, 1, 'r'); c.rect(96 - w / 2, y, 2, 1, 'O'); c.rect(96 + w / 2 - 2, y, 2, 1, 'O'); }
    c.rect(72, 66, 48, 4, 'k'); c.rect(73, 67, 46, 3, 'l'); c.rect(85, 34, 22, 33, 'k'); c.rect(86, 35, 20, 32, 'O'); c.rect(89, 39, 14, 18, 'r'); c.rect(86, 55, 20, 4, 'Y'); c.disc(86, 33, 2, 'Y'); c.disc(105, 33, 2, 'Y');
    c.glow(96, 26, 46, { ...WARM, G: 'l', g: 'A' });
});
await paint('pit', (c) => {
    c.bricks(0, 0, W, 74, STONE); c.floor(72, ['k', 'K', 'n']);
    c.disc(96, 12, 16, 'k'); c.disc(96, 12, 14, 'U'); c.disc(100, 9, 6, 'c'); for (let x = 84; x <= 108; x += 6) c.rect(x, 0, 2, 27, 'k'); c.rect(80, 12, 32, 2, 'k');
    for (let y = 26; y < 96; y++) { const w = 18 + (y - 26) * 0.6; for (let x = 96 - w / 2; x < 96 + w / 2; x++) if ((Math.round(x) + y) % 3 === 0) { const t = c.get(Math.round(x), y); c.set(x, y, ({ K: 'n', n: 'g', k: 'K', g: 'G' } as Record<string, string>)[t] ?? t); } }
    for (const x of [6, 150]) { c.rect(x, 40, 36, 3, 't'); c.rect(x, 60, 36, 3, 't'); c.rect(x, 34, 3, 46, 'B'); c.rect(x + 33, 34, 3, 46, 'B'); c.rect(x + 4, 37, 28, 3, 'h'); c.rect(x + 4, 57, 24, 3, 'A'); }
    for (const x of [54, 136]) { for (let y = 20; y < 44; y += 4) { c.rect(x, y, 2, 3, 'G'); } c.box(x - 2, 44, 6, 5, 'g'); }
    for (let i = 0; i < 90; i++) c.set(20 + c.rand() * 150, 78 + c.rand() * 26, c.rand() < 0.5 ? 'y' : 't');
});
await paint('cistern', (c) => {
    c.bricks(0, 0, W, 66, ['k', 'K', 'n', 'g']); c.disc(96, 24, 20, 'k'); c.disc(96, 24, 17, 'K'); for (let a = 0; a < 6.28; a += 0.32) c.rect(96 + Math.cos(a) * 19 - 1, 24 + Math.sin(a) * 19 - 1, 3, 3, 'G');
    c.fade(66, 42, ['u', 'u', 'K', 'k']);
    for (let y = 28; y < 74; y++) for (let x = 84; x < 109; x++) c.set(x, y, 'UcUuUcCUuc'[(x * 7 + ((y / 6) | 0) * (x % 3)) % 10]);
    for (let i = 0; i < 130; i++) c.set(78 + c.rand() * 38, 70 + c.rand() * 9, c.rand() < 0.5 ? 'C' : 'c');
    for (let i = 0; i < 70; i++) { const y = 74 + c.rand() * 32, w = 3 + c.rand() * 10; c.rect(c.rand() * W, y, w, 1, c.rand() < 0.4 ? 'c' : 'U'); }
    for (const x of [0, 146]) { c.rect(x, 72, 46, 5, 'k'); c.rect(x, 73, 46, 4, 'g'); c.rect(x, 73, 46, 1, 'G'); c.rect(x, 77, 46, 31, 'K'); }
    c.torch(34, 34); c.torch(158, 34); c.glow(35, 32, 26, WARM); c.glow(159, 32, 26, WARM);
    for (let i = 0; i < 40; i++) c.set(c.rand() * W, 52 + c.rand() * 14, c.rand() < 0.5 ? 'E' : 'e');
});

await Promise.all([
    convert('cell_closed', 'prison_cell_closed.webp', 0.72), convert('cell_open', 'prison_cell_open.webp', 0.75),
    convert('corridor', 'dungeon_corridor_2.png', 0.35, 2.4), convert('corridor_dark', 'dungeon_corridor_3.png', 0.35, 1.9), convert('corridor_lit', 'dungeon_corridor.webp', 0.8),
    convert('guard_room', 'guard_tower.webp', 1), convert('armory', 'armory.webp', 0.9, 1.4), convert('storeroom', 'storeroom.png', 0.7, 1.8),
    convert('sewer', 'sewer.webp', 0.8), convert('sewer_exit', 'sewer_exit.webp', 0.75), convert('castle_gate', 'castle_entrance.webp', 1), convert('castle_exit', 'castle_exit.webp', 0.95, 1.1),
]);

writeFileSync('client/src/sprites/manifest.json', `${JSON.stringify([...CHARACTERS, ...Object.keys(ICONS)], null, 2)}\n`);
