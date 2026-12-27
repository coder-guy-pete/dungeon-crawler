import type { Types } from 'mongoose';
import { GraphQLError } from 'graphql';
import { User } from '../models/index.js';
import type { IUser } from '../models/User.js';
import { signToken, AuthenticationError } from '../utils/auth.js';
import * as engine from '../game/engine.js';
import type { Run, Slot } from '../game/types.js';
import { view } from '../game/view.js';
import { STORY, START, ENDINGS } from '../story/index.js';

interface Context {
    user?: { _id: string; username: string; email: string };
}

const token = (user: IUser) => signToken(user.username, user.email, user._id as Types.ObjectId);

const show = (user: IUser, run: Run) =>
    view(STORY, run, { wins: user.wins, losses: user.losses, endingsFound: user.endingsFound }, ENDINGS.length);

async function currentUser(context: Context): Promise<IUser> {
    const user = context.user && (await User.findById(context.user._id));
    if (!user) throw new AuthenticationError('You need to be logged in!');
    return user;
}

/** Saves from an older version of the story cannot be resumed. */
const usable = (run: Run | null): run is Run =>
    run?.version === engine.RUN_VERSION && run.sceneId in STORY;

async function loadGame(context: Context) {
    const user = await currentUser(context);
    if (usable(user.run)) return { user, run: user.run };
    const run = engine.newRun(STORY, START);
    await User.updateOne({ _id: user._id }, { $set: { run } });
    return { user, run };
}

/** Runs one move against the saved game. The client never says where it is, only what it wants to do. */
async function play(context: Context, move: (run: Run) => Run) {
    const { user, run } = await loadGame(context);
    let next: Run;
    try {
        next = move(run);
    } catch (error) {
        if (error instanceof engine.RuleError) {
            throw new GraphQLError(error.message, { extensions: { code: 'RULE' } });
        }
        throw error;
    }

    const died = run.status === 'alive' && next.status === 'dead';
    const finished = run.status === 'alive' && next.status === 'ended';
    const ending = finished ? STORY[next.sceneId].ending!.id : null;

    // Matching on the turn stops a double click from playing twice.
    const saved = await User.findOneAndUpdate(
        { _id: user._id, 'run.turn': run.turn },
        {
            $set: { run: next },
            $inc: { wins: finished ? 1 : 0, losses: died ? 1 : 0 },
            ...(ending ? { $addToSet: { endingsFound: ending } } : {}),
        },
        { new: true },
    );
    if (!saved) throw new GraphQLError('That page has already turned.', { extensions: { code: 'RULE' } });
    return show(saved, next);
}

const resolvers = {
    Query: {
        me: (_: unknown, _args: unknown, context: Context) => currentUser(context),
        game: async (_: unknown, _args: unknown, context: Context) => {
            const { user, run } = await loadGame(context);
            return show(user, run);
        },
    },
    Mutation: {
        createUser: async (
            _: unknown,
            { input }: { input: { username: string; email: string; password: string } },
        ) => {
            const { username, email, password } = input;
            if (await User.exists({ $or: [{ username }, { email }] })) {
                throw new GraphQLError('That name or email is already taken.', { extensions: { code: 'BAD_USER_INPUT' } });
            }
            const user = await User.create({ username, email, password });
            return { token: token(user), user };
        },
        login: async (_: unknown, { email, password }: { email: string; password: string }) => {
            const user = await User.findOne({ email });
            if (!user || !(await user.comparePassword(password))) {
                throw new AuthenticationError('Incorrect email or password.');
            }
            return { token: token(user), user };
        },
        choose: (_: unknown, { choiceId }: { choiceId: string }, context: Context) =>
            play(context, (run) => engine.choose(STORY, run, choiceId)),
        resolveRoll: (_: unknown, { spendLuck }: { spendLuck: boolean }, context: Context) =>
            play(context, (run) => engine.resolveRoll(STORY, run, spendLuck)),
        equip: (_: unknown, { item }: { item: string }, context: Context) =>
            play(context, (run) => engine.equip(STORY, run, item)),
        unequip: (_: unknown, { slot }: { slot: string }, context: Context) =>
            play(context, (run) => engine.unequip(STORY, run, slot as Slot)),
        useItem: (_: unknown, { item }: { item: string }, context: Context) =>
            play(context, (run) => engine.useItem(STORY, run, item)),
        turnBack: (_: unknown, _args: unknown, context: Context) => play(context, engine.turnBack),
        newRun: (_: unknown, _args: unknown, context: Context) =>
            play(context, (run) => ({ ...engine.newRun(STORY, START), turn: run.turn + 1 })),
    },
};

export default resolvers;
