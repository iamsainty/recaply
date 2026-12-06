
export interface GithubRecapResponse {
    success: boolean;
    message: string;
    data: GithubRecapData;
  }
  
  export interface GithubRecapData {
    recapId: string;
    profile: GithubProfile;
    activity: GithubActivity;
    repositories: GithubRepositories;
    languages: GithubLanguage[];
  }
  
  export interface GithubProfile {
    username: string;
    name: string | null;
    avatarUrl: string;
    profileUrl: string;
    followers: number;
    following: number;
    accountCreatedAt: string;
  }
  
  export interface GithubActivity {
    totalContributions: number;
    totalCommits: number;
    totalPullRequests: number;
    totalIssues: number;
    totalPullRequestReviews: number;
    activeDays: number;
    averageContributionsPerDay: number;
    averageContributionsPerActiveDay: number;
    longestStreak: number;
    mostActiveDay: {
      date: string;
      contributions: number;
    };
    mostActiveMonth: {
      month: string;
      contributions: number;
    };
    currentStreak: number;
  }
  
  export interface GithubRepositories {
    total: number;
    totalStars: number;
    totalForks: number;
    topRepositories: GithubRepository[];
    mostStarredRepository: string | null;
  }
  
  export interface GithubRepository {
    name: string;
    url: string;
    commits: number;
    stars: number;
    forks: number;
  }
  
  export interface GithubLanguage {
    name: string;
    bytes: number;
    percentage: number;
  }
  