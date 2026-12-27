import { gql, type DocumentNode } from '@apollo/client';

export const LOGIN = gql`
    mutation Login($email: String!, $password: String!) {
        login(email: $email, password: $password) { token }
    }
`;

export const SIGNUP = gql`
    mutation CreateUser($input: UserInput!) {
        createUser(input: $input) { token }
    }
`;

const GAME_FIELDS = gql`
    fragment ItemFields on Item { id qty name kind description slot perk heal effects { label value } }
    fragment GameFields on Game {
        turn status sceneId chapter chapterTitle title art cast note text tense
        choices { id text locked check { approach stat dc odds parts { label value } } }
        roll { approach die bonus total dc success lucky broke }
        awaitingLuck
        ending { id title recap }
        hero { hp maxHp luck maxLuck strength dexterity wisdom charm block memories honed }
        gear { slot item { ...ItemFields } }
        satchel { ...ItemFields }
        record { wins losses endingsFound totalEndings }
    }
`;

export const GAME = gql`
    query Game { game { ...GameFields } }
    ${GAME_FIELDS}
`;

/** Every move answers with the whole game, under the same name. */
const move = (declare: string, call: string): DocumentNode => gql`
    mutation Move${declare} { game: ${call} { ...GameFields } }
    ${GAME_FIELDS}
`;

export const MOVES = {
    choose: move('($choiceId: String!)', 'choose(choiceId: $choiceId)'),
    resolveRoll: move('($spendLuck: Boolean!)', 'resolveRoll(spendLuck: $spendLuck)'),
    equip: move('($item: String!)', 'equip(item: $item)'),
    unequip: move('($slot: String!)', 'unequip(slot: $slot)'),
    useItem: move('($item: String!)', 'useItem(item: $item)'),
    turnBack: move('', 'turnBack'),
    newRun: move('', 'newRun'),
};
export type Move = keyof typeof MOVES;
