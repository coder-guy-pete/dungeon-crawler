import { Schema, model, Document } from 'mongoose';
import bcrypt from 'bcrypt';
import type { Run } from '../game/types.js';

export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    wins: number;
    losses: number;
    endingsFound: string[];
    run: Run | null;
    comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, match: [/.+@.+\..+/, 'Must match an email address!'] },
    password: { type: String, required: true, minlength: 8 },
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
    endingsFound: { type: [String], default: [] },
    // The saved game. Its shape belongs to game/types.ts, which versions it.
    run: { type: Schema.Types.Mixed, default: null },
}, { minimize: false });

userSchema.pre<IUser>('save', async function (next) {
    if (this.isNew || this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

userSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
};

export default model<IUser>('User', userSchema);
