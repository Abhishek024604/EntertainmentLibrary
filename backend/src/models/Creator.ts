import mongoose, { Document, Schema } from 'mongoose';

export interface ICreator extends Document {
  name: string;
  bio: string;
  avatar: string;
  bgColor: string;
}

const CreatorSchema: Schema = new Schema({
  name: { type: String, required: true },
  bio: { type: String, required: true },
  avatar: { type: String, required: true },
  bgColor: { type: String, default: 'from-blue-100 to-indigo-100' },
}, { timestamps: true });

export default mongoose.model<ICreator>('Creator', CreatorSchema);
