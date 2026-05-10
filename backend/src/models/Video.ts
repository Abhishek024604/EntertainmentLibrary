import mongoose, { Document, Schema } from 'mongoose';

export interface IVideo extends Document {
  title: string;
  category: string;
  videoUrl: string;
  thumbnailUrl: string;
  creatorId: mongoose.Types.ObjectId;
}

const VideoSchema: Schema = new Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  videoUrl: { type: String, required: true },
  thumbnailUrl: { type: String, required: true },
  creatorId: { type: Schema.Types.ObjectId, ref: 'Creator', required: true },
}, { timestamps: true });

export default mongoose.model<IVideo>('Video', VideoSchema);
