import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ITEMS } from '../src/game/items.js';
import type { Approach, Check, Condition, Effect } from '../src/game/types.js';
import { ENDINGS, SCENES, START, STORY } from '../src/story/index.js';
import { play } from './simulate.js';

const checks: Check[] = SCENES.flatMap((s) => s.choices.flatMap((c) => (c.check ? [c.check] : [])));
const outcomes = SCENES.flatMap((s) => s.choices.flatMap((c) =>
    (c.check ? [c.check.success, c.check.fail] : [c]).map((o) => ({ from: `${s.id}:${c.id}`, ...o }))));
const effects: Effect[] = [
    ...outcomes.flatMap((o) => (o.effects ? [o.effects] : [])),
    ...SCENES.flatMap((s) => (s.enter ? [s.enter] : [])),
];
const conditions: Condition[] = [
    ...SCENES.flatMap((s) => [
        ...s.text.map((t) => t.when), ...(s.cast ?? []).map((c) => c.when),
        ...(s.redirect ?? []).map((r) => r.when), ...s.choices.map((c) => c.when),
    ]),
    ...checks.flatMap((c) => (c.mods ?? []).map((m) => m.when)),
].filter((c): c is Condition => !!c);

const runs = Array.from({ length: 9000 }, (_, i) => play(STORY, START, i, (['random', 'careful', 'seeker'] as const)[i % 3]));

describe('the story holds together', () => {
    it('has unique scene and choice ids', () => {
        expect(new Set(SCENES.map((s) => s.id)).size).toBe(SCENES.length);
        for (const s of SCENES) expect(new Set(s.choices.map((c) => c.id)).size, s.id).toBe(s.choices.length);
    });
    it('links only to scenes that exist', () => {
        const targets = [...outcomes, ...SCENES.flatMap((s) => (s.redirect ?? []).map((r) => ({ from: s.id, to: r.to })))];
        expect(targets.filter((o) => !STORY[o.to]).map((o) => `${o.from} -> ${o.to}`)).toEqual([]);
    });
    it('names only items that exist', () => {
        const named = [
            ...effects.flatMap((e) => [...Object.keys(e.give ?? {}), ...Object.keys(e.take ?? {})]),
            ...conditions.flatMap((c) => [...Object.keys(c.has ?? {}), ...(c.lacks ?? []), ...[c.wears, c.notWears].filter((x) => x !== undefined)]),
        ];
        expect(named.filter((i) => !ITEMS[i])).toEqual([]);
    });
    it('only tests flags that something sets', () => {
        const set = new Set(effects.flatMap((e) => e.set ?? []));
        const tested = conditions.flatMap((c) => [...(c.flags ?? []), ...(c.not ?? [])]);
        expect([...new Set(tested)].filter((f) => !set.has(f))).toEqual([]);
    });
    it('only hands out items that exist somewhere to be found', () => {
        const given = new Set(effects.flatMap((e) => Object.keys(e.give ?? {})));
        expect(Object.keys(ITEMS).filter((i) => !given.has(i))).toEqual([]);
    });
});

describe('the story can be played', () => {
    // play() throws if a reader is ever left without a choice.
    it('always finishes', () => {
        expect(runs.filter((r) => r.run.status === 'alive').map((r) => r.path.slice(-6))).toEqual([]);
    });
    it('reaches every scene', () => {
        const seen = new Set(runs.flatMap((r) => [...r.visited]));
        expect(SCENES.map((s) => s.id).filter((id) => !seen.has(id))).toEqual([]);
    });
    it('offers every choice to somebody', () => {
        const taken = new Set(runs.flatMap((r) => [...r.chosen]));
        expect(SCENES.flatMap((s) => s.choices.map((c) => `${s.id}:${c.id}`)).filter((c) => !taken.has(c))).toEqual([]);
    });
    it('reaches every ending', () => {
        const found = new Set(runs.filter((r) => r.run.status === 'ended').map((r) => STORY[r.run.sceneId].ending!.id));
        expect(ENDINGS.map((e) => e.id).filter((e) => !found.has(e))).toEqual([]);
    });
});

describe('equipment matters', () => {
    it.each(Object.entries(ITEMS).filter(([, d]) => d.slot && d.name !== 'Bent Coin'))('%s changes at least two situations', (id, def) => {
        const byApproach = checks.filter((c) => def.bonus?.[c.approach as Approach]).length;
        const byName = conditions.filter((c) => c.wears === id || c.notWears === id).length;
        expect(byApproach + byName).toBeGreaterThanOrEqual(2);
    });
    it('keeps geared players alive more often than bare ones', () => {
        const deaths = (style: 'careful' | 'bare') => {
            const played = Array.from({ length: 3000 }, (_, i) => play(STORY, START, 50000 + i, style));
            return played.filter((p) => p.run.status === 'dead').length / played.length;
        };
        const geared = deaths('careful');
        const bare = deaths('bare');
        // Same choices, same dice: dressing for the job should prevent at least a quarter of deaths.
        expect(geared).toBeLessThan(bare * 0.75);
        // And the dungeon should still have teeth.
        expect(geared).toBeGreaterThan(0.1);
    });
});

describe('every picture named in the story exists', () => {
    const client = new URL('../../client/', import.meta.url);
    it('has art for every scene', () => {
        const missing = [...new Set([...SCENES.map((s) => s.art), 'grave', 'title'])]
            .filter((a) => !existsSync(new URL(`public/scenes/${a}.png`, client)));
        expect(missing).toEqual([]);
    });
    it('has a sprite for every character and item', () => {
        const drawn = JSON.parse(readFileSync(new URL('src/sprites/manifest.json', client), 'utf8')) as string[];
        const needed = [...SCENES.flatMap((s) => (s.cast ?? []).map((c) => c.sprite)), ...Object.keys(ITEMS)];
        expect([...new Set(needed)].filter((n) => !drawn.includes(n))).toEqual([]);
    });
});
