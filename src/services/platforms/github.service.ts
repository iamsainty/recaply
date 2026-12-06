
import type { GithubRecapResponse } from "@/types/github";

export async function fetchGithubRecap(
  username: string,
  year: number
): Promise<GithubRecapResponse> {
  const response = await fetch(
    `/api/platforms/github/${encodeURIComponent(username)}?year=${year}`
  );

  const result: GithubRecapResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Unable to generate your GitHub recap."
    );
  }

  return result;
}
