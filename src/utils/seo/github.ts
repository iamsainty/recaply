import type { Metadata } from "next";
import type { GithubRecapData } from "@/types/github";

const SITE_URL = "https://recap-ly.vercel.app";

export function getGithubRecapMetadata(
  recap: {
    recapId: string;
    username: string;
    year: number;
    data: Record<string, unknown>;
  }
): Metadata {
  const data = recap.data as unknown as GithubRecapData;

  const displayName =
    data.profile?.name?.trim() || recap.username;

  const title = `${displayName}'s GitHub Year in Review ${recap.year}`;

  const description =
    `Explore ${displayName}'s ${recap.year} GitHub journey — ` +
    `${data.activity?.totalContributions?.toLocaleString("en-US") ?? 0} contributions, ` +
    `${data.repositories?.total ?? 0} repositories and a year of building, learning and creating with code.`;

  const canonicalUrl =
    `${SITE_URL}/github/recap-${recap.recapId}/view`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title,
      description,
      siteName: "Recaply",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
