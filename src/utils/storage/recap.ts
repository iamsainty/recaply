import type { GithubRecapResponse } from "@/types/github";

export function storeGithubRecap(
  recap: GithubRecapResponse
): void {
  sessionStorage.setItem(
    `recap:${recap.data.recapId}`,
    JSON.stringify(recap)
  );
}

export function getGithubRecap(
  recapId: string
): GithubRecapResponse | null {
  const storedRecap = sessionStorage.getItem(`recap:${recapId}`);

  if (!storedRecap) return null;

  try {
    return JSON.parse(storedRecap) as GithubRecapResponse;
  } catch {
    sessionStorage.removeItem(`recap:${recapId}`);
    return null;
  }
}