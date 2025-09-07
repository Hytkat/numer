import mongoose, { Schema, model, models } from "mongoose";

export const VIDEO_DIMENSIONS = {
  width: 1920,
  height: 1080,
} as const;

export interface IVideo {
  _id?: mongoose.Types.ObjectId;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  createdAt?: Date;
  updatedAt?: Date;
  controls?: boolean;
  transformation?: {
    height: number;
    width: number;
    quality?: number;
  };
}
const videoSchema = new Schema<IVideo>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    videoUrl: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    controls: { type: Boolean, required: true, default: true },
    transformation: {
      height: {
        type: Number,
        required: true,
        default: VIDEO_DIMENSIONS.height,
      },
      width: { type: Number, required: true, default: VIDEO_DIMENSIONS.width },
      quality: { type: Number, min: 1, max: 100 },
    },
  },
  { timestamps: true },
);

const Video = models?.Video || model<IVideo>("Video", videoSchema);

export default Video;
