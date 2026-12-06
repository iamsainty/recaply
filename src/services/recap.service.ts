import { RecapPlatform } from "@/models/Recap";
import { createRecap } from "@/repositories/recap.repository";

interface SaveRecapInput<T extends object> {
    platform: RecapPlatform;
    username: string;
    year: number;
    data: T;
  }
  
  export async function saveRecap<T extends object>(
    input: SaveRecapInput<T>
  ) {
    const recap = await createRecap(input);
  
    return {
      recapId: recap.recapId,
      platform: recap.platform,
      username: recap.username,
      year: recap.year,
      createdAt: recap.createdAt,
    };
  }