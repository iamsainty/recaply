
import type { Platform } from "@/types/platform";

export const platforms: Platform[] = [
  {
    id: "github",
    name: "GitHub",
    description: "Your year in code.",
    status: "available",
    accent: "#C5F36B",
    accentSoft: "rgba(197, 243, 107, 0.10)",
    placeholder: "Enter your GitHub username",
    buttonText: "Create my recap",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    description: "Beyond the problems",
    status: "coming-soon",
    accent: "#FFA45B",
    accentSoft: "rgba(255, 164, 91, 0.10)",
    placeholder: "Enter your LeetCode username",
    buttonText: "Coming soon",
  },
//   {
//     id: "spotify",
//     name: "Spotify",
//     description: "Your year in music.",
//     status: "coming-soon",
//     accent: "#62E6A5",
//     accentSoft: "rgba(98, 230, 165, 0.10)",
//     placeholder: "Enter your Spotify username",
//     buttonText: "Coming soon",
//   },
];
