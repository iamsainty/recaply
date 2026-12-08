import type { Metadata } from "next";

import GithubRecapPageClient from "./GithubRecapPageClient";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

const SITE_URL = "https://recap-ly.vercel.app";
const S3_BASE_URL = "https://recap-ly.s3.ap-south-1.amazonaws.com";

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { recapId } = await params;

  const normalizedRecapId = recapId.startsWith("recap-")
    ? recapId
    : `recap-${recapId}`;

  const imageUrl = `${S3_BASE_URL}/og/${encodeURIComponent(normalizedRecapId)}`;

  const pageUrl = `${SITE_URL}/github/${encodeURIComponent(recapId)}`;

  return {
    title: "Your GitHub Recap",
    description: "View your personal GitHub year in review on Recaply.",
    alternates: {
      canonical: pageUrl,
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
      url: pageUrl,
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
