import mongoose, { Schema, models, model, Document } from 'mongoose';

export interface IUser extends Document {
  fullName: string;
  firstName?: string;
  lastName?: string;
  email: string;
  password?: string;
  tokens: string;
}

const UserSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String }
  },
);

// ✅ Use existing model if it exists (dev mode safe)
export const User = models.User || model<IUser>('User', UserSchema);
