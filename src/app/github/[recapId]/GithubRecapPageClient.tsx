"use client";

import { useEffect, useState } from "react";

import GithubRecap from "@/components/recap/github/GithubRecap";
import { getGithubRecap } from "@/utils/storage/recap";

import type { GithubRecapResponse } from "@/types/github";

interface Props {
  recapId: string;
}

export default function GithubRecapPageClient({ recapId }: Props) {
  const [recap, setRecap] = useState<GithubRecapResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const normalizedRecapId = recapId.replace(/^recap-/, "");
    const storedRecap = getGithubRecap(normalizedRecapId);

    setRecap(storedRecap);
    setLoading(false);
  }, [recapId]);

  if (loading) {
    return <div className="recap-loading">Loading your recap...</div>;
  }

  if (!recap) {
    return (
      <div className="recap-loading">
        <h2>Recap not found</h2>
        <p>We couldn&apos;t find this recap in your current session.</p>
      </div>
    );
  }

  return <GithubRecap recap={recap} />;
}
