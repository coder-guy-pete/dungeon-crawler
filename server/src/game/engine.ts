import { ITEMS, SLOTS } from './items.js';
import type {
    Approach, Check, Choice, Condition, Dice, Effect, Outcome, Roll, Run, Scene, Slot, Stat,
} from './types.js';

export const RUN_VERSION = 1;
export const MAX_HP = 20;
export const MAX_LUCK = 5;
const COIN_REROLL_BONUS = 3;

export const APPROACH_STAT: Record<Approach, Stat> = {
    fight: 'strength', force: 'strength',
    sneak: 'dexterity', move: 'dexterity', tinker: 'dexterity',
    talk: 'charm', notice: 'wisdom',
};

export type Story = Record<string, Scene>;

/** Raised for moves the rules forbid. Safe to show to the player. */
export class RuleError extends Error {}

export const d20: Dice = () => 1 + Math.floor(Math.random() * 20);

export function newRun(story: Story, start: string): Run {
    const run: Run = {
        version: RUN_VERSION, turn: 0, sceneId: start, chapter: story[start].chapter,
        hp: 16, luck: 2,
        stats: { strength: 2, dexterity: 4, wisdom: 3, charm: 3 },
        gear: { weapon: null, offhand: null, armor: null, trinket: null },
        satchel: {}, flags: [], seen: [start], taken: [], recap: [],
        status: 'alive', cause: null, note: null, lastRoll: null, pending: null, checkpoint: null,
    };
    run.checkpoint = snapshot(run);
    return run;
}

const snapshot = (run: Run): Run => structuredClone({ ...run, checkpoint: null });

export function owned(run: Run, item: string): number {
    const worn = SLOTS.some((slot) => run.gear[slot] === item) ? 1 : 0;
    return (run.satchel[item] ?? 0) + worn;
}

export function wears(run: Run, item: string): boolean {
    return SLOTS.some((slot) => run.gear[slot] === item);
}

export const memories = (run: Run): number => run.flags.filter((f) => f.startsWith('memory:')).length;

export function holds(run: Run, c: Condition | undefined): boolean {
    if (!c) return true;
    if (c.flags && !c.flags.every((f) => run.flags.includes(f))) return false;
    if (c.not && c.not.some((f) => run.flags.includes(f))) return false;
    if (c.has && !Object.entries(c.has).every(([item, n]) => owned(run, item) >= n)) return false;
    if (c.lacks && c.lacks.some((item) => owned(run, item) > 0)) return false;
    if (c.wears && !wears(run, c.wears)) return false;
    if (c.notWears && wears(run, c.notWears)) return false;
    if (c.armed !== undefined && (run.gear.weapon !== null) !== c.armed) return false;
    if (c.memories !== undefined && memories(run) < c.memories) return false;
    if (c.any && !c.any.some((part) => holds(run, part))) return false;
    return true;
}

/** A weapon worked over by the blacksmith bites harder. */
export function gearBonus(run: Run, item: string, approach: Approach): number {
    const def = ITEMS[item];
    const honed = def.slot === 'weapon' && approach === 'fight' && run.flags.includes('honed') ? 2 : 0;
    return (def.bonus?.[approach] ?? 0) + honed;
}

export interface BonusPart { label: string; value: number }

export function bonusParts(run: Run, check: Check): BonusPart[] {
    const stat = APPROACH_STAT[check.approach];
    const parts: BonusPart[] = [{ label: stat[0].toUpperCase() + stat.slice(1), value: run.stats[stat] }];
    for (const slot of SLOTS) {
        const item = run.gear[slot];
        if (!item) continue;
        const value = gearBonus(run, item, check.approach);
        if (value) parts.push({ label: ITEMS[item].name, value });
    }
    for (const mod of check.mods ?? []) {
        if (holds(run, mod.when)) parts.push({ label: mod.label, value: mod.bonus });
    }
    return parts;
}

const sum = (parts: BonusPart[]) => parts.reduce((total, p) => total + p.value, 0);

const succeeds = (die: number, bonus: number, dc: number) => die === 20 || (die !== 1 && die + bonus >= dc);

/** Chance of success as a whole percentage: always 5 to 95. */
export function odds(run: Run, check: Check): number {
    const bonus = sum(bonusParts(run, check));
    let wins = 0;
    for (let die = 1; die <= 20; die++) if (succeeds(die, bonus, check.dc)) wins++;
    return wins * 5;
}

export const totalBlock = (run: Run): number =>
    SLOTS.reduce((total, slot) => total + (run.gear[slot] ? ITEMS[run.gear[slot]!].block ?? 0 : 0), 0);

export type ChoiceState = 'open' | 'locked' | 'hidden';

export function choiceState(run: Run, scene: Scene, choice: Choice): ChoiceState {
    if (choice.once && run.taken.includes(`${scene.id}:${choice.id}`)) return 'hidden';
    if (holds(run, choice.when)) return 'open';
    return choice.locked ? 'locked' : 'hidden';
}

function add(run: Run, item: string, n: number) {
    const def = ITEMS[item];
    if (!def) throw new Error(`Unknown item ${item}`);
    run.satchel[item] = (run.satchel[item] ?? 0) + n;
    // Gear goes straight on if nothing is in the way.
    if (def.slot && run.gear[def.slot] === null) wear(run, item);
}

function remove(run: Run, item: string, n: number) {
    const fromSatchel = Math.min(n, run.satchel[item] ?? 0);
    if (fromSatchel) {
        run.satchel[item] -= fromSatchel;
        if (run.satchel[item] === 0) delete run.satchel[item];
    }
    if (n > fromSatchel) {
        for (const slot of SLOTS) if (run.gear[slot] === item) run.gear[slot] = null;
    }
}

function wear(run: Run, item: string) {
    const slot = ITEMS[item].slot!;
    const current = run.gear[slot];
    remove(run, item, 1);
    if (current) run.satchel[current] = (run.satchel[current] ?? 0) + 1;
    run.gear[slot] = item;
}

function apply(run: Run, e: Effect | undefined) {
    if (!e) return;
    for (const [item, n] of Object.entries(e.take ?? {})) remove(run, item, n);
    for (const [item, n] of Object.entries(e.give ?? {})) add(run, item, n);
    for (const [stat, n] of Object.entries(e.stat ?? {})) run.stats[stat as Stat] += n;
    if (e.set) run.flags = [...new Set([...run.flags, ...e.set])];
    if (e.unset) run.flags = run.flags.filter((f) => !e.unset!.includes(f));
    if (e.luck) run.luck = Math.max(0, Math.min(MAX_LUCK, run.luck + e.luck));
    if (e.recap && !run.recap.includes(e.recap)) run.recap.push(e.recap);
    if (e.heal) run.hp = Math.min(MAX_HP, run.hp + e.heal);
    if (e.harm) {
        const { amount, cause, raw } = e.harm;
        run.hp = Math.max(0, run.hp - (raw ? amount : Math.max(1, amount - totalBlock(run))));
        if (run.hp === 0) {
            run.status = 'dead';
            run.cause = cause;
        }
    }
}

function follow(story: Story, run: Run, outcome: Outcome) {
    run.note = outcome.text ?? null;
    apply(run, outcome.effects);
    if (run.status === 'dead') return;

    let scene = story[outcome.to];
    for (let hops = 0; hops < 5; hops++) {
        const detour = scene.redirect?.find((r) => holds(run, r.when));
        if (!detour) break;
        scene = story[detour.to];
    }
    run.sceneId = scene.id;
    const newChapter = scene.chapter > run.chapter;
    if (newChapter) {
        run.chapter = scene.chapter;
        run.luck = Math.min(MAX_LUCK, run.luck + (wears(run, 'bent-coin') ? 2 : 1));
    }
    if (!run.seen.includes(scene.id)) {
        run.seen.push(scene.id);
        apply(run, scene.enter);
        if (isDead(run)) return;
    }
    if (scene.ending) run.status = 'ended';
    else if (newChapter) run.checkpoint = snapshot(run);
}

const isDead = (run: Run) => run.status === 'dead';

function rollFor(run: Run, check: Check, dice: Dice, lucky: boolean): Roll {
    const bonus = sum(bonusParts(run, check)) + (lucky && wears(run, 'bent-coin') ? COIN_REROLL_BONUS : 0);
    const die = dice();
    return {
        approach: check.approach, die, bonus, total: die + bonus, dc: check.dc,
        success: succeeds(die, bonus, check.dc), lucky,
    };
}

function settle(story: Story, run: Run, check: Check, roll: Roll) {
    if (!roll.success) {
        const weapon = run.gear.weapon;
        if (weapon && ITEMS[weapon].fragile && gearBonus(run, weapon, check.approach) > 0) {
            run.gear.weapon = null;
            roll.broke = ITEMS[weapon].name;
        }
    }
    run.pending = null;
    run.lastRoll = roll;
    follow(story, run, roll.success ? check.success : check.fail);
}

/** Copy, change, return: callers never see a half-applied turn. */
function turn(run: Run, change: (next: Run) => void): Run {
    const next = structuredClone(run);
    next.turn += 1;
    change(next);
    return next;
}

function requireAlive(run: Run) {
    if (run.status !== 'alive') throw new RuleError('This tale has already ended.');
}
function requireFree(run: Run) {
    requireAlive(run);
    if (run.pending) throw new RuleError('The dice are still on the table.');
}

export function choose(story: Story, run: Run, choiceId: string, dice: Dice = d20): Run {
    requireFree(run);
    const scene = story[run.sceneId];
    const choice = scene.choices.find((c) => c.id === choiceId);
    if (!choice || choiceState(run, scene, choice) !== 'open') throw new RuleError('You cannot do that here.');

    return turn(run, (next) => {
        next.lastRoll = null;
        if (choice.once) next.taken.push(`${scene.id}:${choice.id}`);
        if (!choice.check) {
            // A choice's own text is its label, not narration.
            follow(story, next, { to: choice.to, ...(choice.effects && { effects: choice.effects }) });
            return;
        }
        const roll = rollFor(next, choice.check, dice, false);
        if (!roll.success && next.luck > 0) next.pending = { choiceId, roll };
        else settle(story, next, choice.check, roll);
    });
}

export function resolveRoll(story: Story, run: Run, spendLuck: boolean, dice: Dice = d20): Run {
    requireAlive(run);
    if (!run.pending) throw new RuleError('There is no roll to settle.');
    const { choiceId, roll } = run.pending;
    const check = story[run.sceneId].choices.find((c) => c.id === choiceId)!.check!;
    if (!spendLuck) return turn(run, (next) => settle(story, next, check, roll));
    if (run.luck < 1) throw new RuleError('Your Luck has run out.');

    return turn(run, (next) => {
        next.luck -= 1;
        const again = rollFor(next, check, dice, true);
        if (!again.success && next.luck > 0) next.pending = { choiceId, roll: again };
        else settle(story, next, check, again);
    });
}

function requireCalm(story: Story, run: Run) {
    requireFree(run);
    if (story[run.sceneId].tense) throw new RuleError('No time for that now!');
}

export function equip(story: Story, run: Run, item: string): Run {
    requireCalm(story, run);
    if (!ITEMS[item]?.slot) throw new RuleError('You cannot wear that.');
    if (!run.satchel[item]) throw new RuleError('You are not carrying that.');
    return turn(run, (next) => wear(next, item));
}

export function unequip(story: Story, run: Run, slot: Slot): Run {
    requireCalm(story, run);
    const item = SLOTS.includes(slot) ? run.gear[slot] : null;
    if (!item) throw new RuleError('Nothing is worn there.');
    return turn(run, (next) => {
        next.gear[slot] = null;
        next.satchel[item] = (next.satchel[item] ?? 0) + 1;
    });
}

export function useItem(story: Story, run: Run, item: string): Run {
    requireCalm(story, run);
    const heal = ITEMS[item]?.heal;
    if (!heal || !run.satchel[item]) throw new RuleError('You cannot use that.');
    if (run.hp >= MAX_HP) throw new RuleError('You are not hurt.');
    return turn(run, (next) => {
        remove(next, item, 1);
        next.hp = Math.min(MAX_HP, next.hp + heal);
    });
}

/** After death: reopen the book at the start of the chapter, rested enough to try again. */
export function turnBack(run: Run): Run {
    if (run.status !== 'dead' || !run.checkpoint) throw new RuleError('There is no page to turn back to.');
    const back = structuredClone(run.checkpoint);
    return {
        ...back, checkpoint: structuredClone(run.checkpoint), turn: run.turn + 1,
        hp: Math.max(back.hp, 14), luck: Math.max(back.luck, 2),
        note: null, lastRoll: null,
    };
}
