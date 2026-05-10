import mongoose, { Document, Schema } from 'mongoose';

export interface ICreatorApplication extends Document {
  name: string;
  email: string;
  bio: string;
  contentType: string;
  portfolio?: string;
  avatarUrl?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

const CreatorApplicationSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  bio: { type: String, required: true },
  contentType: { type: String, required: true },
  portfolio: { type: String },
  avatarUrl: { type: String },
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
}, { timestamps: true });

export default mongoose.model<ICreatorApplication>('CreatorApplication', CreatorApplicationSchema);
