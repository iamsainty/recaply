import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { findRecapById } from "@/repositories/recap.repository";

import GithubRecapPageClient from "./GithubRecapPageClient";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

const SITE_URL = "https://recap-ly.vercel.app";
const S3_BASE_URL = "https://recap-ly.s3.ap-south-1.amazonaws.com";

export const instant = false;

function normalizeRecapId(recapId: string): string {
  return recapId.replace(/^recap-/, "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();

  const { recapId } = await params;
  const normalizedRecapId = normalizeRecapId(recapId);

  const recap = await findRecapById(normalizedRecapId);

  if (!recap || recap.platform !== "github") {
    return {
      title: "GitHub Recap Not Found | Recaply",
      description: "This GitHub recap could not be found on Recaply.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const normalizedPublicId = `recap-${recap.recapId}`;
  const imageUrl = `${S3_BASE_URL}/og/${encodeURIComponent(
    normalizedPublicId
  )}`;
  const pageUrl = `${SITE_URL}/github/${encodeURIComponent(recapId)}`;

  return {
    title: `${recap.username}'s GitHub Recap`,
    description: `Explore ${recap.username}'s ${recap.year} GitHub year in review on Recaply.`,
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
      title: `${recap.username}'s GitHub Recap`,
      description: `Explore ${recap.username}'s ${recap.year} GitHub year in review on Recaply.`,
      url: pageUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${recap.username}'s GitHub Year in Review`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${recap.username}'s GitHub Recap`,
      description: `Explore ${recap.username}'s ${recap.year} GitHub year in review on Recaply.`,
      images: [imageUrl],
    },
  };
}

export default async function GithubRecapPage({ params }: Props) {
  await connection();

  const { recapId } = await params;
  const normalizedRecapId = normalizeRecapId(recapId);

  const recap = await findRecapById(normalizedRecapId);

  if (!recap || recap.platform !== "github") {
    notFound();
  }

  return <GithubRecapPageClient recapId={recapId} />;
}
