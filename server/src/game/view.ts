import { ITEMS, SLOTS } from './items.js';
import {
    APPROACH_STAT, MAX_HP, MAX_LUCK, bonusParts, choiceState, holds, memories, odds, totalBlock, type Story,
} from './engine.js';
import type { Cause, Choice, Run, Scene } from './types.js';

const EPITAPHS: Record<Cause, string> = {
    blade: 'Steel finds the gap that steel always finds. You have time to be surprised by how quiet it is.',
    beating: 'They do not stop when you fall. The last thing you hear is someone counting, badly, and laughing.',
    fall: 'The dark goes down a great deal further than you did not think to ask about.',
    powder: 'There is a light, and then the light is everything, and then there is no one for it to shine on.',
    water: 'The cold is patient. It holds you the way the castle did, and it does not let go.',
    vermin: 'You sit down to rest a moment. In the walls, small feet begin to gather.',
    arrow: 'You do not hear it. You look down, puzzled, at the feathers.',
};

export const APPROACH_NAME = {
    fight: 'Fight', force: 'Force', sneak: 'Sneak', move: 'Agility', tinker: 'Tinker', talk: 'Talk', notice: 'Notice',
} as const;

function itemView(id: string, qty: number) {
    const def = ITEMS[id];
    const effects: { label: string; value: number }[] = Object.entries(def.bonus ?? {}).map(([approach, value]) => ({
        label: APPROACH_NAME[approach as keyof typeof APPROACH_NAME], value: value as number,
    }));
    if (def.block) effects.push({ label: 'Block', value: def.block });
    return {
        id, qty, name: def.name, kind: def.kind, description: def.description,
        slot: def.slot ?? null, perk: def.perk ?? null, heal: def.heal ?? null, effects,
    };
}

function choiceView(run: Run, scene: Scene, choice: Choice) {
    const open = choiceState(run, scene, choice) === 'open';
    const check = open ? choice.check : undefined;
    return {
        id: choice.id,
        text: choice.text,
        locked: open ? null : choice.locked ?? null,
        check: check
            ? {
                approach: APPROACH_NAME[check.approach],
                stat: APPROACH_STAT[check.approach],
                dc: check.dc,
                odds: odds(run, check),
                parts: bonusParts(run, check),
            }
            : null,
    };
}

export interface PlayerRecord { wins: number; losses: number; endingsFound: string[] }

export function view(story: Story, run: Run, record: PlayerRecord, totalEndings: number) {
    const scene = story[run.sceneId];
    const dead = run.status === 'dead';
    const pendingRoll = run.pending?.roll ?? null;
    const roll = pendingRoll ?? run.lastRoll;

    return {
        turn: run.turn,
        status: run.status,
        sceneId: scene.id,
        chapter: scene.chapter,
        chapterTitle: CHAPTERS[scene.chapter],
        title: dead ? 'Here the Tale Breaks Off' : scene.title,
        art: dead ? 'grave' : scene.art,
        cast: dead ? [] : (scene.cast ?? []).filter((c) => holds(run, c.when)).map((c) => c.sprite),
        note: run.note,
        text: dead
            ? [EPITAPHS[run.cause ?? 'blade']]
            : scene.text.filter((p) => holds(run, p.when)).map((p) => p.text),
        tense: scene.tense ?? false,
        choices: run.status === 'alive' && !run.pending
            ? scene.choices.filter((c) => choiceState(run, scene, c) !== 'hidden').map((c) => choiceView(run, scene, c))
            : [],
        roll: roll && { ...roll, approach: APPROACH_NAME[roll.approach], broke: roll.broke ?? null },
        awaitingLuck: run.pending !== null,
        ending: run.status === 'ended' && scene.ending ? { ...scene.ending, recap: run.recap } : null,
        hero: {
            hp: run.hp, maxHp: MAX_HP, luck: run.luck, maxLuck: MAX_LUCK,
            block: totalBlock(run), memories: memories(run), honed: run.flags.includes('honed'),
            ...run.stats,
        },
        gear: SLOTS.map((slot) => ({ slot, item: run.gear[slot] ? itemView(run.gear[slot]!, 1) : null })),
        satchel: Object.entries(run.satchel).map(([id, qty]) => itemView(id, qty)),
        record: { ...record, totalEndings },
    };
}

export const CHAPTERS = [
    '', 'The Cell', 'Under Mythrodor', 'The Breaking', "The Hunter's Road", 'Ashveil', 'The Last Page',
];
