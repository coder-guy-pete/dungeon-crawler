/** Mirrors the GraphQL Game type. */
export interface Effect { label: string; value: number }
export interface Item {
    id: string; qty: number; name: string; kind: 'gear' | 'use' | 'key' | 'misc'; description: string;
    slot: string | null; perk: string | null; heal: number | null; effects: Effect[];
}
export interface Choice {
    id: string; text: string; locked: string | null;
    check: { approach: string; stat: string; dc: number; odds: number; parts: Effect[] } | null;
}
export interface Roll {
    approach: string; die: number; bonus: number; total: number; dc: number;
    success: boolean; lucky: boolean; broke: string | null;
}
export interface Hero {
    hp: number; maxHp: number; luck: number; maxLuck: number; block: number; memories: number; honed: boolean;
    strength: number; dexterity: number; wisdom: number; charm: number;
}
export interface Game {
    turn: number; status: 'alive' | 'dead' | 'ended'; sceneId: string;
    chapter: number; chapterTitle: string; title: string; art: string; cast: string[];
    note: string | null; text: string[]; tense: boolean; choices: Choice[];
    roll: Roll | null; awaitingLuck: boolean;
    ending: { id: string; title: string; recap: string[] } | null;
    hero: Hero;
    gear: { slot: string; item: Item | null }[];
    satchel: Item[];
    record: { wins: number; losses: number; endingsFound: string[]; totalEndings: number };
}
