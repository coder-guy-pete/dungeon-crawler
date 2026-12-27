import { describe, expect, it } from 'vitest';
import * as g from '../src/game/engine.js';
import type { Check, Run, Scene } from '../src/game/types.js';

const check = (over: Partial<Check> = {}): Check => ({
    approach: 'fight', dc: 12, success: { to: 'b', text: 'yes' }, fail: { to: 'c', text: 'no' }, ...over,
});
const scene = (id: string, over: Partial<Scene> = {}): Scene => ({
    id, chapter: 1, title: id, art: 'x', text: [{ text: id }],
    choices: [{ id: 'back', text: 'back', to: 'a' }], ...over,
});
const story: g.Story = Object.fromEntries([
    scene('a', {
        choices: [
            { id: 'roll', text: '', check: check() },
            { id: 'pain', text: 'Ouch', to: 'b', effects: { harm: { amount: 5, cause: 'blade' } } },
            { id: 'die', text: '', to: 'b', effects: { harm: { amount: 99, cause: 'arrow' } } },
            { id: 'secret', text: '', to: 'b', when: { flags: ['x'] } },
            { id: 'hinted', text: '', to: 'b', when: { wears: 'lantern' }, locked: 'Needs light' },
            { id: 'once', text: '', to: 'a', once: true, effects: { give: { 'iron-bar': 1 } } },
            { id: 'next', text: '', to: 'd' },
            { id: 'end', text: '', to: 'end' },
        ],
    }),
    scene('b'), scene('c', { tense: true }), scene('d', { chapter: 2, choices: [{ id: 'die', text: '', to: 'b', effects: { harm: { amount: 99, cause: 'fall' } } }] }),
    scene('end', { ending: { id: 'e', title: 'E' }, choices: [] }),
].map((s) => [s.id, s]));

const start = (over: Partial<Run> = {}): Run => ({ ...g.newRun(story, 'a'), luck: 3, ...over });
const die = (n: number) => () => n;
const wearing = (gear: Partial<Run['gear']>) => ({ weapon: null, offhand: null, armor: null, trinket: null, ...gear });

describe('odds', () => {
    it('counts the faces that succeed', () => {
        expect(g.odds(start(), check({ dc: 12 }))).toBe(55); // Strength 2: 10 or better
    });
    it('never drops below 5 or rises above 95', () => {
        expect(g.odds(start(), check({ dc: 99 }))).toBe(5);
        expect(g.odds(start(), check({ dc: -99 }))).toBe(95);
    });
    it('improves with the right gear, worsens with the wrong gear', () => {
        const armed = start({ gear: wearing({ weapon: 'guards-sword' }) });
        expect(g.odds(armed, check())).toBe(80);
        expect(g.odds(armed, check({ approach: 'sneak' }))).toBeLessThan(g.odds(start(), check({ approach: 'sneak' })));
    });
    it('honing helps only weapons, only in fights', () => {
        const honed = start({ flags: ['honed'], gear: wearing({ weapon: 'iron-bar' }) });
        expect(g.gearBonus(honed, 'iron-bar', 'fight')).toBe(4);
        expect(g.gearBonus(honed, 'iron-bar', 'force')).toBe(4);
    });
});

describe('rolling', () => {
    it('follows success and failure', () => {
        expect(g.choose(story, start(), 'roll', die(15)).sceneId).toBe('b');
        expect(g.choose(story, start({ luck: 0 }), 'roll', die(2)).sceneId).toBe('c');
    });
    it('narrates outcomes, but never repeats the label of a plain choice', () => {
        expect(g.choose(story, start(), 'roll', die(15)).note).toBe('yes');
        expect(g.choose(story, start(), 'pain').note).toBeNull();
    });
    it('a natural 1 fails and a natural 20 succeeds', () => {
        const strong = start({ luck: 0, stats: { strength: 50, dexterity: 0, wisdom: 0, charm: 0 } });
        expect(g.choose(story, strong, 'roll', die(1)).sceneId).toBe('c');
        const weak = start({ stats: { strength: -50, dexterity: 0, wisdom: 0, charm: 0 } });
        expect(g.choose(story, weak, 'roll', die(20)).sceneId).toBe('b');
    });
    it('holds a failed roll until Luck is spent or declined', () => {
        const held = g.choose(story, start(), 'roll', die(2));
        expect(held.sceneId).toBe('a');
        expect(held.pending?.roll.die).toBe(2);
        expect(() => g.choose(story, held, 'pain')).toThrow(g.RuleError);
        expect(() => g.useItem(story, held, 'bandage')).toThrow(g.RuleError);

        const lucky = g.resolveRoll(story, held, true, die(18));
        expect(lucky).toMatchObject({ sceneId: 'b', luck: 2, pending: null });
        expect(g.resolveRoll(story, held, false)).toMatchObject({ sceneId: 'c', luck: 3, pending: null });
    });
    it('the bent coin sweetens a re-roll', () => {
        const held = g.choose(story, start({ gear: wearing({ trinket: 'bent-coin' }) }), 'roll', die(2));
        expect(g.resolveRoll(story, held, true, die(7)).sceneId).toBe('b'); // 7 + 2 + 3
    });
    it('a fragile weapon breaks on failure only when it was helping', () => {
        const run = start({ luck: 0, gear: wearing({ weapon: 'sharp-stone' }) });
        const failed = g.choose(story, run, 'roll', die(2));
        expect(failed.gear.weapon).toBeNull();
        expect(failed.lastRoll?.broke).toBe('Sharp Stone');
        expect(g.choose(story, run, 'roll', die(19)).gear.weapon).toBe('sharp-stone');
    });
});

describe('harm, death and turning back', () => {
    it('armor soaks damage, but never all of it', () => {
        expect(g.choose(story, start(), 'pain').hp).toBe(11);
        const mailed = start({ gear: wearing({ armor: 'chain-hauberk' }) });
        expect(g.choose(story, mailed, 'pain').hp).toBe(14);
        const both = start({ gear: wearing({ armor: 'chain-hauberk', offhand: 'leather-shield' }) });
        expect(g.choose(story, both, 'pain').hp).toBe(15);
    });
    it('returns the dead to the start of their chapter', () => {
        const chapter2 = g.choose(story, start(), 'next');
        expect(chapter2).toMatchObject({ chapter: 2, luck: 4 });
        const dead = g.choose(story, chapter2, 'die');
        expect(dead).toMatchObject({ status: 'dead', cause: 'fall', hp: 0 });
        expect(() => g.choose(story, dead, 'back')).toThrow(g.RuleError);
        const back = g.turnBack(dead);
        expect(back).toMatchObject({ status: 'alive', sceneId: 'd' });
        expect(back.turn).toBeGreaterThan(dead.turn);
        // And it can be done more than once.
        expect(g.turnBack(g.choose(story, back, 'die')).sceneId).toBe('d');
    });
    it('only the dead may turn back', () => expect(() => g.turnBack(start())).toThrow(g.RuleError));
});

describe('gear', () => {
    it('goes on by itself when the slot is free, and swaps without being lost', () => {
        let run = g.choose(story, start(), 'once');
        expect(run.gear.weapon).toBe('iron-bar');
        run = { ...run, satchel: { 'guards-sword': 1 } };
        run = g.equip(story, run, 'guards-sword');
        expect(run.gear.weapon).toBe('guards-sword');
        expect(run.satchel).toEqual({ 'iron-bar': 1 });
        run = g.unequip(story, run, 'weapon');
        expect(run.gear.weapon).toBeNull();
        expect(run.satchel).toEqual({ 'iron-bar': 1, 'guards-sword': 1 });
    });
    it('worn items still count as owned', () => {
        const run = start({ gear: wearing({ weapon: 'guards-sword' }) });
        expect(g.holds(run, { has: { 'guards-sword': 1 } })).toBe(true);
    });
    it('cannot be changed in the middle of danger', () => {
        const run = start({ sceneId: 'c', satchel: { 'guards-sword': 1 } });
        expect(() => g.equip(story, run, 'guards-sword')).toThrow('No time');
    });
    it('refuses what you do not have or cannot wear', () => {
        expect(() => g.equip(story, start(), 'guards-sword')).toThrow(g.RuleError);
        expect(() => g.equip(story, start({ satchel: { coins: 1 } }), 'coins')).toThrow(g.RuleError);
        expect(() => g.equip(story, start(), 'toString')).toThrow(g.RuleError);
        expect(() => g.unequip(story, start(), 'constructor' as never)).toThrow(g.RuleError);
    });
});

describe('cheating', () => {
    it.each(['secret', 'hinted', 'nonsense', '__proto__'])('refuses the choice %s', (id) => {
        expect(() => g.choose(story, start(), id)).toThrow(g.RuleError);
    });
    it('refuses a one-time choice the second time', () => {
        const run = g.choose(story, start(), 'once');
        expect(() => g.choose(story, run, 'once')).toThrow(g.RuleError);
    });
    it('does not change the run it was given', () => {
        const run = start();
        const before = structuredClone(run);
        g.choose(story, run, 'pain');
        expect(run).toEqual(before);
    });
    it('stops after an ending', () => {
        const over = g.choose(story, start(), 'end');
        expect(over.status).toBe('ended');
        expect(() => g.choose(story, over, 'back')).toThrow(g.RuleError);
    });
});
