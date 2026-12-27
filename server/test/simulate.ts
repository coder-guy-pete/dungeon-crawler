import { choiceState, choose, newRun, odds, resolveRoll, equip, useItem, type Story } from '../src/game/engine.js';
import { ITEMS } from '../src/game/items.js';
import type { Choice, Dice, Run } from '../src/game/types.js';

/** Small seeded generator, so a failing playthrough can be repeated. */
export function seeded(seed: number): () => number {
    let a = seed;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export type Style = 'random' | 'careful' | 'bare' | 'seeker';

/** What someone hunting for the secret ending would pick, when it is on offer. */
const SEEK = new Set([
    'c1_wake:listen', 'c1_wake:cup', 'c1_cup:smell', 'c1_wake:wall', 'c1_wake:cot', 'c1_wake:door', 'c2_corridor:light',
    'c2_voices:sneak', 'c2_voices:wait', 'c2_guardroom:box', 'c2_guardroom_late:box', 'c2_strongbox:open', 'c2_junction:pit',
    'c3_pit:sleep', 'c3_pit:nan', 'c3_nan:listen', 'c3_yard:carry', 'c4_milestone:study', 'c4_milestone:ring',
    'c5_street:tavern', 'c5_tavern:accuse', 'c5_street:forge', 'c5_forge:flue', 'c5_square:hall', 'c5_hall:queen',
]);

export interface Playthrough { run: Run; visited: Set<string>; chosen: Set<string>; steps: number; path: string[] }

/**
 * Everyone but the seeker picks choices at random, so the difference between them is how they use gear.
 * random: wears things at random. careful: dresses for each check. bare: wears nothing. seeker: careful, and after every memory.
 */
export function play(story: Story, start: string, seed: number, style: Style): Playthrough {
    const rand = seeded(seed);
    const dice: Dice = () => 1 + Math.floor(rand() * 20);
    let run = newRun(story, start);
    const visited = new Set([start]);
    const chosen = new Set<string>();
    const path = [start];
    let steps = 0;

    while (run.status === 'alive' && steps++ < 400) {
        if (style === 'bare') {
            run = structuredClone(run);
            for (const slot of ['weapon', 'offhand', 'armor', 'trinket'] as const) run.gear[slot] = null;
        }
        if (run.pending) {
            run = resolveRoll(story, run, style === 'random' ? rand() < 0.5 : true, dice);
        } else {
            const scene = story[run.sceneId];
            const calm = !scene.tense;
            if (calm && style !== 'random' && run.hp <= 13 && run.satchel.bandage) run = useItem(story, run, 'bandage');
            const open = scene.choices.filter((c) => choiceState(run, scene, c) === 'open');
            if (!open.length) throw new Error(`Stuck in ${scene.id} with flags ${run.flags.join(' ')}`);
            const pool: Choice[] = open;
            const sought = style === 'seeker' && open.find((c) => SEEK.has(`${scene.id}:${c.id}`));
            const pick = sought || pool[Math.floor(rand() * pool.length)];
            if (style === 'random' && calm && rand() < 0.3) {
                const gear = Object.keys(run.satchel).filter((i) => ITEMS[i].slot);
                if (gear.length) { run = equip(story, run, gear[Math.floor(rand() * gear.length)]); continue; }
            }
            if ((style === 'careful' || style === 'seeker') && calm && pick.check) {
                for (const item of Object.keys(run.satchel).filter((i) => ITEMS[i].slot)) {
                    const tried = equip(story, run, item);
                    const still = choiceState(tried, scene, pick) === 'open';
                    if (still && odds(tried, pick.check) > odds(run, pick.check)) run = tried;
                }
            }
            chosen.add(`${scene.id}:${pick.id}`);
            run = choose(story, run, pick.id, dice);
        }
        visited.add(run.sceneId);
        if (path[path.length - 1] !== run.sceneId) path.push(run.sceneId);
    }
    return { run, visited, chosen, steps, path };
}
