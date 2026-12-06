import mongoose, { Schema, Document, Model } from "mongoose";

export type RecapPlatform = "github" | "leetcode";

export interface IRecap extends Document {
  recapId: string;
  platform: RecapPlatform;
  username: string;
  year: number;
  data: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const RecapSchema = new Schema<IRecap>(
  {
    recapId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    platform: {
      type: String,
      required: true,
      enum: ["github", "leetcode"],
    },
    username: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
    },
    data: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

RecapSchema.index({
  platform: 1,
  username: 1,
  year: 1,
  createdAt: -1,
});

const Recap: Model<IRecap> =
  mongoose.models.Recap ||
  mongoose.model<IRecap>("Recap", RecapSchema);

export default Recap;