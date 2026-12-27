// npx tsx test/report.ts: how hard is the story, and which endings do people reach?
import { ENDINGS, START, STORY } from '../src/story/index.js';
import { play, type Style } from './simulate.js';

for (const style of ['random', 'careful', 'bare', 'seeker'] as Style[]) {
    const n = 4000;
    const ends: Record<string, number> = {};
    const deaths: Record<string, number> = {};
    let steps = 0;
    for (let i = 0; i < n; i++) {
        const { run, steps: s } = play(STORY, START, i, style);
        steps += s;
        const key = run.status === 'ended' ? STORY[run.sceneId].ending!.id : 'died';
        ends[key] = (ends[key] ?? 0) + 1;
        if (run.status === 'dead') deaths[run.sceneId] = (deaths[run.sceneId] ?? 0) + 1;
    }
    const pct = (x = 0) => `${((x / n) * 100).toFixed(1)}%`;
    console.log(`\n${style}: ${(steps / n).toFixed(0)} steps, died ${pct(ends.died)}`);
    console.log(' ', ENDINGS.map((e) => `${e.id} ${pct(ends[e.id])}`).join('  '));
    console.log('  deadliest:', Object.entries(deaths).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} ${pct(v)}`).join('  '));
}
