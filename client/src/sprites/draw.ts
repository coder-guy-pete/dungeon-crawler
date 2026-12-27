import { PALETTE } from './palette';

export function drawGrid(ctx: CanvasRenderingContext2D, grid: ArrayLike<ArrayLike<string>>, ox = 0, oy = 0) {
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            const color = PALETTE[grid[y][x]];
            if (!color) continue;
            ctx.fillStyle = color;
            ctx.fillRect(ox + x, oy + y, 1, 1);
        }
    }
}
