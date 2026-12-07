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
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadRecap() {
      try {
        setLoading(true);
        setError(null);

        const normalizedRecapId = recapId.replace(/^recap-/, "");
        const fetchedRecap = await getGithubRecap(normalizedRecapId);

        if (isMounted) {
          setRecap(fetchedRecap);
        }
      } catch (error) {
        if (isMounted) {
          setError(
            error instanceof Error ? error.message : "Unable to load recap."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadRecap();

    return () => {
      isMounted = false;
    };
  }, [recapId]);

  if (loading) {
    return <div className="recap-loading">Loading your recap...</div>;
  }

  if (error || !recap) {
    return (
      <div className="recap-loading">
        <h2>Recap not found</h2>
        <p>{error || "We couldn't find this recap."}</p>
      </div>
    );
  }

  return <GithubRecap recap={recap} />;
}
