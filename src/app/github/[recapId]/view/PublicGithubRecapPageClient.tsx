"use client";

import { useEffect, useState } from "react";

import GithubRecap from "@/components/recap/github/GithubRecap";
import RecapStateView from "@/components/recap/github/RecapStateView";
import { getGithubRecap } from "@/utils/storage/recap";

import type { GithubRecapResponse } from "@/types/github";

interface Props {
  recapId: string;
}

export default function PublicGithubRecapPageClient({ recapId }: Props) {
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
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Unable to load recap."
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
    return (
      <RecapStateView mode="loading" message="Opening shared recap..." />
    );
  }

  if (error || !recap) {
    return (
      <RecapStateView
        mode="error"
        title="Recap not found"
        message={error || "We couldn't find this recap."}
      />
    );
  }

  return <GithubRecap recap={recap} isPublicView />;
}
