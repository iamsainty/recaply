
/* ---------------- GitHub GraphQL Response ---------------- */

export interface GitHubGraphQLResponse<T> {
    data?: T;
    errors?: {
      message: string;
      type?: string;
    }[];
  }

  export interface GitHubServiceResponse<T> {
    success: boolean;
    message: string;
    data: T | null;
  }
  
  /* ---------------- User Profile ---------------- */
  
  export interface GitHubUser {
    login: string;
    name: string | null;
    avatarUrl: string;
    url: string;
    bio: string | null;
    company: string | null;
    location: string | null;
    createdAt: string;
  
    followers: {
      totalCount: number;
    };
  
    following: {
      totalCount: number;
    };
  
    repositories: {
      totalCount: number;
      nodes: GitHubRepository[];
    };
  
    contributionsCollection: GitHubContributions;
  }
  
  /* ---------------- Repository ---------------- */
  
  export interface GitHubRepository {
    name: string;
    nameWithOwner: string;
    url: string;
    description: string | null;
    createdAt: string;
    pushedAt: string | null;
    stargazerCount: number;
    forkCount: number;
  
    primaryLanguage: {
      name: string;
    } | null;
  
    languages: {
      edges: {
        size: number;
        node: {
          name: string;
        };
      }[];
    };
  }
  
  /* ---------------- Contributions ---------------- */
  
  export interface GitHubContributions {
    totalCommitContributions: number;
    totalIssueContributions: number;
    totalPullRequestContributions: number;
    totalPullRequestReviewContributions: number;
    totalRepositoryContributions: number;
    totalRepositoriesWithContributedCommits: number;
  
    contributionCalendar: {
      totalContributions: number;
      weeks: {
        contributionDays: {
          date: string;
          contributionCount: number;
        }[];
      }[];
    };
  
    commitContributionsByRepository: {
      repository: {
        nameWithOwner: string;
        url: string;
        stargazerCount: number;
        forkCount: number;
      };
      contributions: {
        totalCount: number;
      };
    }[];
  }
  
  /* ---------------- GitHub Recap ---------------- */
  
  export interface GitHubRecap {
    profile: {
      username: string;
      name: string | null;
      avatarUrl: string;
      profileUrl: string;
      followers: number;
      following: number;
      accountCreatedAt: string;
    };
  
    activity: {
      totalContributions: number;
      totalCommits: number;
      totalPullRequests: number;
      totalIssues: number;
      totalPullRequestReviews: number;
      activeDays: number;
      averageContributionsPerDay: number;
      averageContributionsPerActiveDay: number;
      longestStreak: number;
      currentStreak: number;
      mostActiveDay: {
        date: string;
        contributions: number;
      } | null;
      mostActiveMonth: {
        month: string;
        contributions: number;
      } | null;
    };
  
    repositories: {
      total: number;
      totalStars: number;
      totalForks: number;
      topRepositories: {
        name: string;
        url: string;
        commits: number;
        stars: number;
        forks: number;
      }[];
      mostStarredRepository: string | null;
    };
  
    languages: {
      name: string;
      bytes: number;
      percentage: number;
    }[];
  }
  