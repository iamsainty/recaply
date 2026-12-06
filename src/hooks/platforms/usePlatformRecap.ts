"use client";

import { useState } from "react";

import { fetchGithubRecap } from "@/services/platforms/github.service";
import { validateGithubUsername } from "@/utils/validation/github";
import type { GithubRecapResponse } from "@/types/github";

interface UsePlatformRecapReturn {
  loading: boolean;
  error: string;
  generateRecap: (
    username: string
  ) => Promise<GithubRecapResponse | null>;
}

export function usePlatformRecap(): UsePlatformRecapReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateRecap = async (
    username: string
  ): Promise<GithubRecapResponse | null> => {
    const validationError = validateGithubUsername(username);

    if (validationError) {
      setError(validationError);
      return null;
    }

    setLoading(true);
    setError("");

    try {
      const year = new Date().getFullYear();

      const result = await fetchGithubRecap(
        username.trim(),
        year
      );

      return result;
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );

      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    generateRecap,
  };
}
