// Runs the API against a throwaway in-memory MongoDB, so local play never touches a real database.
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import { randomBytes } from 'node:crypto';

const mongo = await MongoMemoryServer.create();
process.env.MONGODB_URI = mongo.getUri('dungeon');
process.env.JWT_SECRET_KEY = randomBytes(32).toString('hex');
await import('../src/server.js');
