const typeDefs = `
  type StorySegment {
    id: ID!
    segmentId: Int!
    text: String!
    choices: [Choice!]!
    ending: Boolean
    win: Boolean
    loss: Boolean
    backgroundImage: String
  }

  type Requirements {
    inventory: JSON
    stats: JSON
  }

  type Choice {
    text: String!
    nextSegmentId: Int!
    effects: Effects
    requirements: Requirements
    soundEffect: String
  }

  type Effects {
    inventory: JSON
    stats: JSON
  }

  type Equipment {
    weapon: String
    armor: String
  }

  type User {
    id: ID!
    username: String!
    email: String!
    password: String!
    wins: Int
    losses: Int
    currentSegmentId: Int!
    inventory: JSON
    stats: JSON
    equipment: Equipment
  }

  input UserInput {
    username: String!
    email: String!
    password: String!
  }

  type Sound {
    url: String
  }

  type Auth {
    token: String!
    user: User!
  }

  scalar JSON

  type Query {
    getStorySegment(segmentId: Int!): StorySegment
    me: User
    getSound(soundQuery: String!): Sound
  }

  type Mutation {
    createUser(input: UserInput!): Auth
    login(email: String!, password: String!): Auth
    choosePath(segmentId: Int!, choiceIndex: Int!): StorySegment
    resetGame: User
    equipItem(itemName: String!): User
    unequipItem(slot: String!): User
  }
`;

export default typeDefs;
