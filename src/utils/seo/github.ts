
import type { Metadata } from "next";
import type { GithubRecapData } from "@/types/github";

const SITE_URL = "https://recap-ly.vercel.app";
const S3_BASE_URL =
  "https://recap-ly.s3.ap-south-1.amazonaws.com";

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

  const imageUrl =
    `${S3_BASE_URL}/og/recap-${recap.recapId}`;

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
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${displayName}'s ${recap.year} GitHub Year in Review`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
