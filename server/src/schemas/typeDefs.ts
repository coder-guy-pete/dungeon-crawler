const typeDefs = `
  type User {
    id: ID!
    username: String!
    email: String!
    wins: Int!
    losses: Int!
  }

  type Effect { label: String! value: Int! }

  type Item {
    id: String!
    qty: Int!
    name: String!
    kind: String!
    description: String!
    slot: String
    perk: String
    heal: Int
    effects: [Effect!]!
  }

  type GearSlot { slot: String! item: Item }

  type Check {
    approach: String!
    stat: String!
    dc: Int!
    odds: Int!
    parts: [Effect!]!
  }

  type Choice {
    id: String!
    text: String!
    "Why the choice is out of reach, or null when it is open."
    locked: String
    check: Check
  }

  type Roll {
    approach: String!
    die: Int!
    bonus: Int!
    total: Int!
    dc: Int!
    success: Boolean!
    lucky: Boolean!
    broke: String
  }

  type Hero {
    hp: Int!
    maxHp: Int!
    luck: Int!
    maxLuck: Int!
    strength: Int!
    dexterity: Int!
    wisdom: Int!
    charm: Int!
    block: Int!
    memories: Int!
    honed: Boolean!
  }

  type Ending { id: String! title: String! recap: [String!]! }

  type Record { wins: Int! losses: Int! endingsFound: [String!]! totalEndings: Int! }

  type Game {
    turn: Int!
    status: String!
    sceneId: String!
    chapter: Int!
    chapterTitle: String!
    title: String!
    art: String!
    cast: [String!]!
    note: String
    text: [String!]!
    tense: Boolean!
    choices: [Choice!]!
    roll: Roll
    awaitingLuck: Boolean!
    ending: Ending
    hero: Hero!
    gear: [GearSlot!]!
    satchel: [Item!]!
    record: Record!
  }

  input UserInput { username: String! email: String! password: String! }

  type Auth { token: String! user: User! }

  type Query {
    me: User
    game: Game!
  }

  type Mutation {
    createUser(input: UserInput!): Auth
    login(email: String!, password: String!): Auth
    choose(choiceId: String!): Game!
    resolveRoll(spendLuck: Boolean!): Game!
    equip(item: String!): Game!
    unequip(slot: String!): Game!
    useItem(item: String!): Game!
    "After a death: go back to the start of the chapter."
    turnBack: Game!
    newRun: Game!
  }
`;

export default typeDefs;
