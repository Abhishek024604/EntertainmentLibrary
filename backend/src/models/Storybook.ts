import mongoose, { Document, Schema } from 'mongoose';

export interface IStorybookPage {
  pageNumber: number;
  imageUrl: string;
  text: string;
}

export interface IStorybook extends Document {
  title: string;
  pages: number;
  category: string;
  coverUrl: string;
  creatorId: mongoose.Types.ObjectId;
  contentPages?: IStorybookPage[];
}

const StorybookPageSchema = new Schema({
  pageNumber: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  text: { type: String, required: true }
}, { _id: false });

const StorybookSchema: Schema = new Schema({
  title: { type: String, required: true },
  pages: { type: Number, required: true },
  category: { type: String, required: true },
  coverUrl: { type: String, required: true },
  creatorId: { type: Schema.Types.ObjectId, ref: 'Creator', required: true },
  contentPages: [StorybookPageSchema]
}, { timestamps: true });

export default mongoose.model<IStorybook>('Storybook', StorybookSchema);
