import type { Metadata } from "next";

import GithubRecapPageClient from "./GithubRecapPageClient";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

const SITE_URL = "https://recap-ly.vercel.app";

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { recapId } = await params;

  const imageUrl = `${SITE_URL}/github/${encodeURIComponent(
    recapId
  )}/opengraph-image`;

  return {
    title: "Your GitHub Recap",
    description: "View your personal GitHub year in review on Recaply.",
    alternates: {
      canonical: `/github/${encodeURIComponent(recapId)}`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      siteName: "Recaply",
      title: "Your GitHub Recap",
      description: "View your personal GitHub year in review on Recaply.",
      url: `${SITE_URL}/github/${encodeURIComponent(recapId)}`,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: "GitHub Year in Review on Recaply",
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Your GitHub Recap",
      description: "View your personal GitHub year in review on Recaply.",
      images: [imageUrl],
    },
  };
}

export default async function GithubRecapPage({ params }: Props) {
  const { recapId } = await params;

  return <GithubRecapPageClient recapId={recapId} />;
}
