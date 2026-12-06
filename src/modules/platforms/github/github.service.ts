import { GITHUB_RECAP_QUERY } from "./github.queries";
import { GitHubServiceResponse, GitHubUser } from "./github.types";

const GITHUB_API_BASE_URL = process.env.GITHUB_API_BASE_URL;
const GITHUB_PAT = process.env.GITHUB_PAT;

export async function getGitHubDetails(username: string, year: number): Promise<GitHubServiceResponse<GitHubUser>> {
  if (!GITHUB_API_BASE_URL || !GITHUB_PAT) {
    throw new Error("GitHub API environment variables are missing");
  }

  const from = new Date(Date.UTC(year, 0, 1)).toISOString();
  const to = new Date(Date.UTC(year, 11, 31, 23, 59, 59)).toISOString();

  const response = await fetch(`${GITHUB_API_BASE_URL}/graphql`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GITHUB_PAT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: GITHUB_RECAP_QUERY,
      variables: {
        username,
        from,
        to,
      },
    }),
    cache: "no-store",
  });

  const result = await response.json();

  if(!response.ok){
    console.error(result);
    return {
        success: false,
        message: "Failed to fetch GitHub details",
        data: null,
    }
  }

  if(!result.data?.user){
    console.error(result);
    return {
        success: false,
        message: "GitHub user not found",
        data: null,
    }
  }

  return {
    success: true,
    message: "GitHub details fetched successfully",
    data: result.data.user,
  };
}
