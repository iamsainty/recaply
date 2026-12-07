
import type { GithubRecapResponse } from "@/types/github";

const STORAGE_PREFIX = "recap:";

export async function storeGithubRecap(
  recap: GithubRecapResponse
): Promise<void> {
  sessionStorage.setItem(
    `${STORAGE_PREFIX}${recap.data.recapId}`,
    JSON.stringify(recap)
  );
}

export async function getGithubRecap(
  recapId: string
): Promise<GithubRecapResponse> {
  const storageKey = `${STORAGE_PREFIX}${recapId}`;

  // 1. Check session storage first.
  const storedRecap = sessionStorage.getItem(storageKey);

  if (storedRecap) {
    try {
      return JSON.parse(storedRecap) as GithubRecapResponse;
    } catch {
      sessionStorage.removeItem(storageKey);
    }
  }

  // 2. Fetch recap from API if not available in session storage.
  const response = await fetch(`/api/recaps/${encodeURIComponent(recapId)}`);

  const result: GithubRecapResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Unable to fetch recap.");
  }

  // 3. Store the fetched recap in session storage.
  await storeGithubRecap(result);

  // 4. Return the recap.
  return result;
}
