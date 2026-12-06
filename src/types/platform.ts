export type PlatformId = "github" | "leetcode";

export type PlatformStatus = "available" | "coming-soon";

export interface Platform {
  id: PlatformId;
  name: string;
  description: string;
  status: PlatformStatus;
  accent: string;
  accentSoft: string;
  placeholder: string;
  buttonText: string;
}
