import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";

import { findRecapById } from "@/repositories/recap.repository";
import { getGithubRecapMetadata } from "@/utils/seo/github";

import PublicGithubRecapPageClient from "./PublicGithubRecapPageClient";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

export const instant = false;

function normalizeRecapId(recapId: string): string {
  return recapId.replace(/^recap-/, "");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();

  const { recapId } = await params;
  const normalizedRecapId = normalizeRecapId(recapId);

  try {
    const recap = await findRecapById(normalizedRecapId);

    if (!recap || recap.platform !== "github") {
      return {
        title: "GitHub Recap Not Found",
        description: "This GitHub recap could not be found on Recaply.",
        robots: {
          index: false,
          follow: true,
        },
      };
    }

    return getGithubRecapMetadata({
      recapId: recap.recapId,
      username: recap.username,
      year: recap.year,
      data: recap.data,
    });
  } catch (error) {
    console.error("Unable to generate recap metadata:", error);

    return {
      title: "GitHub Year in Review | Recaply",
      description: "Explore a year of GitHub activity with Recaply.",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

export default async function GithubRecapViewPage({ params }: Props) {
  await connection();

  const { recapId } = await params;
  const normalizedRecapId = normalizeRecapId(recapId);

  const recap = await findRecapById(normalizedRecapId);

  if (!recap || recap.platform !== "github") {
    notFound();
  }

  return <PublicGithubRecapPageClient recapId={recapId} />;
}
