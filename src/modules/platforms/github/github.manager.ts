
import { getGitHubDetails } from "./github.service";
import type {
  GitHubRecap,
  GitHubUser,
} from "./github.types";

export async function getDetails(
  username: string,
  year: number
): Promise<GitHubRecap> {
  // Fetch GitHub details
  const response = await getGitHubDetails(username, year);

  if (!response.success || !response.data) {
    throw new Error(response.message);
  }

  const user: GitHubUser = response.data;

  const contributions = user.contributionsCollection;
  const repositories = user.repositories.nodes;

  // Flatten contribution calendar
  const contributionDays =
    contributions.contributionCalendar.weeks.flatMap(
      (week) => week.contributionDays
    );

  // Contribution statistics
  const activeDays = contributionDays.filter(
    (day) => day.contributionCount > 0
  );

  const totalContributions =
    contributions.contributionCalendar.totalContributions;

  const daysInYear =
    new Date(Date.UTC(year, 1, 29)).getUTCDate() === 29
      ? 366
      : 365;

  const averageContributionsPerDay = Number(
    (totalContributions / daysInYear).toFixed(2)
  );

  const averageContributionsPerActiveDay =
    activeDays.length > 0
      ? Number(
          (totalContributions / activeDays.length).toFixed(2)
        )
      : 0;

  // Longest contribution streak
  let longestStreak = 0;
  let currentStreak = 0;

  for (const day of contributionDays) {
    if (day.contributionCount > 0) {
      currentStreak++;

      longestStreak = Math.max(
        longestStreak,
        currentStreak
      );
    } else {
      currentStreak = 0;
    }
  }

  // Most active day
  const mostActiveDay = contributionDays.reduce<
    { date: string; contributions: number } | null
  >((best, day) => {
    if (
      !best ||
      day.contributionCount > best.contributions
    ) {
      return {
        date: day.date,
        contributions: day.contributionCount,
      };
    }

    return best;
  }, null);

  // Monthly contribution aggregation
  const monthlyContributions = new Map<string, number>();

  for (const day of contributionDays) {
    const month = day.date.slice(0, 7);

    monthlyContributions.set(
      month,
      (monthlyContributions.get(month) ?? 0) +
        day.contributionCount
    );
  }

  // Most active month
  const mostActiveMonth = [...monthlyContributions.entries()]
    .reduce<
      { month: string; contributions: number } | null
    >((best, [month, count]) => {
      if (!best || count > best.contributions) {
        return {
          month: new Intl.DateTimeFormat("en", {
            month: "long",
            timeZone: "UTC",
          }).format(new Date(`${month}-01T00:00:00Z`)),
          contributions: count,
        };
      }

      return best;
    }, null);

  // Language aggregation
  const languageBytes = new Map<string, number>();

  for (const repository of repositories) {
    for (const edge of repository.languages.edges) {
      const language = edge.node.name;

      languageBytes.set(
        language,
        (languageBytes.get(language) ?? 0) + edge.size
      );
    }
  }

  const totalLanguageBytes = [...languageBytes.values()].reduce(
    (total, bytes) => total + bytes,
    0
  );

  const languages = [...languageBytes.entries()]
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage:
        totalLanguageBytes > 0
          ? Number(
              ((bytes / totalLanguageBytes) * 100).toFixed(2)
            )
          : 0,
    }))
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 3);

  // Top three repositories by yearly commits
  const topRepositories =
    contributions.commitContributionsByRepository.map(
      (item) => ({
        name: item.repository.nameWithOwner,
        url: item.repository.url,
        commits: item.contributions.totalCount,
        stars: item.repository.stargazerCount,
        forks: item.repository.forkCount,
      })
    );

  // Total repository stars and forks
  const totalStars = repositories.reduce(
    (total, repository) =>
      total + repository.stargazerCount,
    0
  );

  const totalForks = repositories.reduce(
    (total, repository) =>
      total + repository.forkCount,
    0
  );

  // Most starred repository
  const mostStarredRepository = repositories.reduce<
    string | null
  >((best, repository) => {
    if (!best) {
      return repository.nameWithOwner;
    }

    const bestRepository = repositories.find(
      (item) => item.nameWithOwner === best
    );

    return repository.stargazerCount >
      (bestRepository?.stargazerCount ?? 0)
      ? repository.nameWithOwner
      : best;
  }, null);

  // Final recap
  return {
    profile: {
      username: user.login,
      name: user.name,
      avatarUrl: user.avatarUrl,
      profileUrl: user.url,
      followers: user.followers.totalCount,
      following: user.following.totalCount,
      accountCreatedAt: user.createdAt,
    },

    activity: {
      totalContributions,
      totalCommits: contributions.totalCommitContributions,
      totalPullRequests:
        contributions.totalPullRequestContributions,
      totalIssues: contributions.totalIssueContributions,
      totalPullRequestReviews:
        contributions.totalPullRequestReviewContributions,
      activeDays: activeDays.length,
      averageContributionsPerDay,
      averageContributionsPerActiveDay,
      longestStreak,
      mostActiveDay,
      mostActiveMonth,
      currentStreak
    },

    repositories: {
      total: user.repositories.totalCount,
      totalStars,
      totalForks,
      topRepositories,
      mostStarredRepository,
    },

    languages,
  };
}
