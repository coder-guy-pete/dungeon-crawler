import { useEffect, useRef } from 'react';
import { drawGrid } from './draw';
import { ICONS } from './icons';

/** A 16x16 icon. Decorative: whatever it sits beside should say what it is. */
export function Icon({ id, size = 32 }: { id: string; size?: number }) {
    const ref = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const ctx = ref.current?.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, 16, 16);
        drawGrid(ctx, ICONS[id] ?? ICONS.empty);
    }, [id]);
    return <canvas ref={ref} width={16} height={16} className="pixels" style={{ width: size, height: size }} aria-hidden />;
}
