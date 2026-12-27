import { ApolloClient, ApolloLink, ApolloProvider, InMemoryCache, Observable } from '@apollo/client';
import { mount } from 'cypress/react';
import type { Game as GameState, Item } from '../game/types';
import '../retro.css';
import Game from './Game';

const item = (over: Partial<Item>): Item => ({
    id: 'iron-bar', qty: 1, name: 'Iron Bar', kind: 'gear', description: 'A leg of your own cot.',
    slot: 'weapon', perk: null, heal: null, effects: [{ label: 'Force', value: 4 }], ...over,
});
const stone = item({ id: 'sharp-stone', name: 'Sharp Stone', effects: [{ label: 'Tinker', value: 2 }] });
const slots = (weapon: Item | null): GameState['gear'] => ['weapon', 'offhand', 'armor', 'trinket'].map((slot) => ({ slot, item: slot === 'weapon' ? weapon : null }));

const door: GameState = {
    turn: 3, status: 'alive', sceneId: 'c1_door', chapter: 1, chapterTitle: 'The Cell', title: 'The Door', art: 'cell_closed', cast: [],
    note: null, text: ['Oak, banded with iron.'], tense: false,
    choices: [
        { id: 'pick', text: 'Pick the lock.', locked: null, check: { approach: 'Tinker', stat: 'dexterity', dc: 14, odds: 65, parts: [{ label: 'Dexterity', value: 4 }, { label: 'Sharp Stone', value: 2 }] } },
        { id: 'pry', text: 'Pry the hinges.', locked: 'Needs a lever in your hand.', check: null },
        { id: 'back', text: 'Step away.', locked: null, check: null },
    ],
    roll: null, awaitingLuck: false, ending: null,
    hero: { hp: 16, maxHp: 20, luck: 2, maxLuck: 5, strength: 2, dexterity: 4, wisdom: 3, charm: 3, block: 0, memories: 0, honed: false },
    gear: slots(stone), satchel: [item({})],
    record: { wins: 0, losses: 1, endingsFound: [], totalEndings: 6 },
};
const roll = { approach: 'Tinker', die: 3, bonus: 6, total: 9, dc: 14, success: false, lucky: false, broke: null };
const open: GameState = { ...door, turn: 5, sceneId: 'c1_open', title: 'Over the Threshold', note: 'The lock gives up with a sigh.', text: ['The corridor breathes on you.'], choices: [{ id: 'go', text: 'Step out.', locked: null, check: null }] };

/** Answers each request with the next page, and remembers what was asked. */
function openBook(...pages: GameState[]) {
    const asked: { name: string; variables: Record<string, unknown> }[] = [];
    const link = new ApolloLink((operation) => new Observable((observer) => {
        const field = operation.query.definitions.find((d) => d.kind === 'OperationDefinition')!.selectionSet.selections[0];
        asked.push({ name: field.kind === 'Field' ? field.name.value : '', variables: operation.variables });
        observer.next({ data: { game: pages[Math.min(asked.length, pages.length) - 1] } });
        observer.complete();
    }));
    const client = new ApolloClient({ link, cache: new InMemoryCache({ addTypename: false }) });
    mount(<ApolloProvider client={client}><Game /></ApolloProvider>);
    // Skip the typewriter, unless the dice are lying on top of the page.
    if (!pages[0].awaitingLuck) cy.get('.text').click();
    return asked;
}

describe('<Game />', () => {
    beforeEach(() => { localStorage.setItem('muted', '1'); cy.viewport(1200, 900); });

    it('shows the page, the odds, and why a choice is locked', () => {
        const asked = openBook(door);
        cy.contains('h1', 'Chapter 1: The Cell');
        cy.contains('.choice', 'Pick the lock.').should('contain', '65%').and('contain', '+2 Sharp Stone');
        cy.contains('.choice', 'Pry the hinges.').should('have.attr', 'aria-disabled', 'true').and('contain', 'Needs a lever').click();
        cy.get('[data-testid=hp]').should('have.text', '16/20').then(() => expect(asked).to.have.length(1));
    });

    it('holds a failed roll for Luck, then turns the page', () => {
        const asked = openBook(door, { ...door, turn: 4, awaitingLuck: true, choices: [], roll }, { ...open, roll: { ...roll, die: 17, total: 23, success: true, lucky: true } });
        cy.contains('.choice', 'Pick the lock.').click();
        cy.contains('3 + 6 = 9 against 14');
        cy.contains('h2', 'The Door');
        cy.contains('button', 'Spend 1 Luck').click();
        cy.contains('Success');
        cy.contains('button', 'Continue').click();
        cy.contains('h2', 'Over the Threshold');
        cy.contains('The lock gives up with a sigh.').then(() => {
            expect(asked.map((a) => a.name)).to.deep.equal(['game', 'choose', 'resolveRoll']);
            expect(asked[1].variables).to.deep.equal({ choiceId: 'pick' });
            expect(asked[2].variables).to.deep.equal({ spendLuck: true });
        });
    });

    it('puts an unsettled roll back on the table after a reload', () => {
        openBook({ ...door, awaitingLuck: true, choices: [], roll });
        cy.contains('button', 'Accept it');
    });

    it('compares gear before equipping, then dresses the hero', () => {
        const asked = openBook(door, { ...door, turn: 4, gear: slots(item({})), satchel: [stone] });
        cy.get('button[aria-label="Iron Bar"]').click();
        cy.contains('.detail', 'Instead of Sharp Stone').should('contain', 'Force +4').and('contain', 'Tinker -2');
        cy.contains('button', 'Equip').click();
        cy.get('button[aria-label="Weapon: Iron Bar"]');
        cy.get('[data-testid=stage]').should('have.attr', 'data-gear').and('contain', 'iron-bar').then(() => {
            expect(asked[1]).to.deep.equal({ name: 'equip', variables: { item: 'iron-bar' } });
        });
    });

    it('locks gear in the middle of danger', () => {
        openBook({ ...door, tense: true });
        cy.contains('No time to change gear!');
        cy.get('button[aria-label="Iron Bar"]').click();
        cy.contains('button', 'Equip').should('be.disabled');
    });

    it('can be played from the keyboard', () => {
        const asked = openBook(door, { ...open, roll: null });
        cy.contains('.choice', 'Step away.');
        cy.get('body').type('3');
        cy.contains('h2', 'Over the Threshold').then(() => expect(asked[1].variables).to.deep.equal({ choiceId: 'back' }));
    });

    it('offers a way back from death', () => {
        const asked = openBook({ ...door, status: 'dead', art: 'grave', choices: [], text: ['It was quick.'] }, door);
        cy.contains('You are dead.');
        cy.contains('button', 'Turn back').click();
        cy.contains('h2', 'The Door').then(() => expect(asked[1].name).to.equal('turnBack'));
    });

    it('closes with the ending and how you got there', () => {
        openBook({ ...door, status: 'ended', choices: [], ending: { id: 'vanish', title: 'No Name at All', recap: ['You picked the lock with a stone.'] }, record: { ...door.record, endingsFound: ['vanish'] } });
        cy.contains('The End: No Name at All');
        cy.contains('You picked the lock with a stone.');
        cy.contains('Endings found: 1 of 6');
    });
});
