export type Stat = 'strength' | 'dexterity' | 'wisdom' | 'charm';

/** What a risky choice asks of you. Each approach leans on one stat, and gear modifies approaches. */
export type Approach = 'fight' | 'force' | 'sneak' | 'move' | 'tinker' | 'talk' | 'notice';

export type Slot = 'weapon' | 'offhand' | 'armor' | 'trinket';

export interface ItemDef {
    name: string;
    kind: 'gear' | 'use' | 'key' | 'misc';
    description: string;
    slot?: Slot;
    /** Added to checks of the given approach while worn. */
    bonus?: Partial<Record<Approach, number>>;
    /** Damage soaked from each hit while worn. */
    block?: number;
    /** Breaks when it helps with a check that fails. */
    fragile?: boolean;
    /** HP restored when used from the satchel. */
    heal?: number;
    /** What it does beyond numbers, in words. */
    perk?: string;
}

/** Every listed part must hold. */
export interface Condition {
    flags?: string[];
    not?: string[];
    /** Owned, whether worn or in the satchel. */
    has?: Record<string, number>;
    lacks?: string[];
    wears?: string;
    notWears?: string;
    armed?: boolean;
    memories?: number;
    any?: Condition[];
}

export interface Effect {
    /** Harm is reduced by worn armor unless `raw`. */
    harm?: { amount: number; cause: Cause; raw?: boolean };
    heal?: number;
    luck?: number;
    stat?: Partial<Record<Stat, number>>;
    give?: Record<string, number>;
    take?: Record<string, number>;
    set?: string[];
    unset?: string[];
    /** A line for the closing "how you got here" page. */
    recap?: string;
}

export type Cause = 'blade' | 'beating' | 'fall' | 'powder' | 'water' | 'vermin' | 'arrow';

export interface Outcome {
    to: string;
    /** Shown above the next scene: what just happened. */
    text?: string;
    effects?: Effect;
}

export interface CheckMod {
    when: Condition;
    bonus: number;
    label: string;
}

export interface Check {
    approach: Approach;
    dc: number;
    mods?: CheckMod[];
    success: Outcome;
    fail: Outcome;
}

interface ChoiceBase {
    id: string;
    text: string;
    /** Hidden while unmet, unless `locked` gives a hint to show instead. */
    when?: Condition;
    locked?: string;
    /** Disappears after being taken. */
    once?: boolean;
}
export type Choice = ChoiceBase & ((Outcome & { check?: never }) | { check: Check; to?: never });

export interface Passage {
    when?: Condition;
    text: string;
}

export interface CastMember {
    sprite: string;
    when?: Condition;
}

export interface Scene {
    id: string;
    chapter: number;
    title: string;
    art: string;
    cast?: CastMember[];
    /** All passages whose condition holds are shown, in order. */
    text: Passage[];
    choices: Choice[];
    /** Applied the first time you arrive. */
    enter?: Effect;
    /** Evaluated on arrival; the first match sends you elsewhere. */
    redirect?: { when: Condition; to: string }[];
    /** Danger: no time to change gear or rummage in the satchel. */
    tense?: boolean;
    ending?: { id: string; title: string };
}

export interface Roll {
    approach: Approach;
    die: number;
    bonus: number;
    total: number;
    dc: number;
    success: boolean;
    lucky: boolean;
    broke?: string;
}

export interface Run {
    version: number;
    turn: number;
    sceneId: string;
    chapter: number;
    hp: number;
    luck: number;
    stats: Record<Stat, number>;
    gear: Record<Slot, string | null>;
    satchel: Record<string, number>;
    flags: string[];
    seen: string[];
    taken: string[];
    recap: string[];
    status: 'alive' | 'dead' | 'ended';
    cause: Cause | null;
    /** Narration of the last outcome. */
    note: string | null;
    lastRoll: Roll | null;
    /** A failed roll waiting for the player to accept it or spend Luck. */
    pending: { choiceId: string; roll: Roll } | null;
    checkpoint: Run | null;
}

export type Dice = () => number;
