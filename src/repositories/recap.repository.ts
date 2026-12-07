
import connectDB from "@/app/lib/mongodb";
import Recap, { IRecap, RecapPlatform } from "@/models/Recap";
import { randomBytes } from "crypto";

interface CreateRecapInput<T extends object> {
  platform: RecapPlatform;
  username: string;
  year: number;
  data: T;
}

export async function createRecap<T extends object>(
  input: CreateRecapInput<T>
): Promise<IRecap> {
  await connectDB();

  const recapId = randomBytes(8).toString("hex");

  const recap = await Recap.create({
    recapId,
    platform: input.platform,
    username: input.username,
    year: input.year,
    data: { ...input.data },
  });

  return recap;
}

export async function findRecapById(
  recapId: string
): Promise<IRecap | null> {
  await connectDB();

  return Recap.findOne({ recapId }).exec();
}
