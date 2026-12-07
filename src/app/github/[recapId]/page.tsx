import type { Metadata } from "next";

import GithubRecapPageClient from "./GithubRecapPageClient";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { recapId } = await params;

  return {
    title: "Your GitHub Recap",
    description: "View your personal GitHub year in review on Recaply.",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: false,
        follow: false,
      },
    },
    alternates: {
      canonical: `/github/${encodeURIComponent(recapId)}`,
    },
  };
}

export default async function GithubRecapPage({ params }: Props) {
  const { recapId } = await params;

  return <GithubRecapPageClient recapId={recapId} />;
}
