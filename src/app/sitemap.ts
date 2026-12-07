
import type { MetadataRoute } from "next";

import connectDB from "@/app/lib/mongodb";
import Recap from "@/models/Recap";

const SITE_URL = "https://recap-ly.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connectDB();

  const recaps = await Recap.find({ platform: "github" })
    .select("recapId updatedAt createdAt")
    .lean();

  const recapUrls: MetadataRoute.Sitemap = recaps.flatMap((recap) => {
    const lastModified = recap.updatedAt ?? recap.createdAt;

    return [
      {
        url: `${SITE_URL}/github/recap-${recap.recapId}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      },
      {
        url: `${SITE_URL}/github/recap-${recap.recapId}/view`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      },
    ];
  });

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...recapUrls,
  ];
}
