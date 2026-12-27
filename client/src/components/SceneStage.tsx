import { useEffect, useRef, useState } from 'react';
import { breathe, character, hero, type Grid } from '../sprites/characters';
import { drawGrid } from '../sprites/draw';
import { calm } from '../game/motion';

const W = 192;
const H = 108;
const FEET = 104;
const BEAT = 550;

interface Props {
    art: string;
    cast: string[];
    gear: Record<string, string | null>;
    /** The hero is not standing in every picture. */
    showHero: boolean;
    label: string;
}

export default function SceneStage({ art, cast, gear, showHero, label }: Props) {
    const ref = useRef<HTMLCanvasElement>(null);
    const [backdrop, setBackdrop] = useState<HTMLImageElement | null>(null);
    const castKey = cast.join();
    const gearKey = JSON.stringify(gear);

    useEffect(() => {
        let current = true;
        const image = new Image();
        image.onload = () => { if (current) setBackdrop(image); };
        image.src = `/scenes/${art}.png`;
        return () => { current = false; };
    }, [art]);

    useEffect(() => {
        const ctx = ref.current?.getContext('2d');
        if (!ctx) return;
        const names = castKey ? castKey.split(',') : [];
        const others = names.map(character);
        const actors: { frames: [Grid, Grid]; x: number }[] = [];
        const add = (grid: Grid, x: number) => actors.push({ frames: [grid, breathe(grid)], x });
        if (showHero) add(hero(JSON.parse(gearKey)), names.length ? 34 : 80);
        const spacing = names.length > 2 ? 32 : 38;
        const left = 126 - ((names.length - 1) * spacing) / 2 - 16;
        others.forEach((grid, i) => add(grid, left + i * spacing));

        const draw = (beat: number) => {
            ctx.clearRect(0, 0, W, H);
            if (backdrop) ctx.drawImage(backdrop, 0, 0);
            actors.forEach(({ frames, x }, i) => {
                ctx.fillStyle = 'rgba(13, 11, 20, 0.55)';
                ctx.fillRect(x + 6, FEET - 2, 20, 2);
                ctx.fillRect(x + 8, FEET, 16, 1);
                drawGrid(ctx, frames[(beat + i) % 2], Math.round(x), FEET - 32);
            });
        };
        draw(0);
        if (calm()) return;
        let beat = 0;
        const timer = setInterval(() => draw(++beat), BEAT);
        return () => clearInterval(timer);
    }, [backdrop, castKey, gearKey, showHero]);

    return <canvas ref={ref} width={W} height={H} className="stage pixels" role="img" aria-label={label} data-testid="stage" data-art={art} data-gear={gearKey} />;
}
