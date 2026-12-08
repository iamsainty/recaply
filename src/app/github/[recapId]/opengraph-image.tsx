import { notFound } from "next/navigation";

import { findRecapById } from "@/repositories/recap.repository";
import { createGithubOgImage } from "@/utils/seo/github-og";
import { GithubRecapData } from "@/types/github";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

export const alt = "GitHub Year in Review on Recaply";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: Props) {
  const { recapId } = await params;
  const normalizedRecapId = recapId.replace(/^recap-/, "");

  const recap = await findRecapById(normalizedRecapId);

  if (!recap || recap.platform !== "github") {
    notFound();
  }

  return createGithubOgImage({
    username: recap.username,
    year: recap.year,
    data: recap.data as unknown as GithubRecapData,
  });
}
