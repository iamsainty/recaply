"use client";

import { useCallback, useEffect, useState } from "react";

import { fetchGithubRecap } from "@/services/platforms/github.service";
import { validateGithubUsername } from "@/utils/validation/github";
import type { GithubRecapResponse } from "@/types/github";

const LOADING_STEPS = [
  "Connecting to GitHub...",
  "Counting your commits...",
  "Finding your best streaks...",
  "Wrapping your 5 cards...",
];

export function normalizeGithubInput(raw: string): string {
  let value = raw.trim();

  // Strip full GitHub URLs if user pastes a profile link
  value = value.replace(/^https?:\/\/(www\.)?github\.com\//i, "");
  // Strip leading @ if user types @username
  value = value.replace(/^@+/, "");
  // Take only the first path segment if they pasted github.com/user/repo
  value = value.split(/[/?#]/)[0] ?? "";

  return value.trim();
}

interface UsePlatformRecapReturn {
  loading: boolean;
  loadingStep: string;
  error: string;
  clearError: () => void;
  generateRecap: (username: string) => Promise<GithubRecapResponse | null>;
}

export function usePlatformRecap(): UsePlatformRecapReturn {
  const [loading, setLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!loading) {
      setStepIndex(0);
      return;
    }

    const timer = window.setInterval(() => {
      setStepIndex((prev) =>
        prev < LOADING_STEPS.length - 1 ? prev + 1 : prev
      );
    }, 1100);

    return () => window.clearInterval(timer);
  }, [loading]);

  const clearError = useCallback(() => {
    setError("");
  }, []);

  const generateRecap = async (
    rawUsername: string
  ): Promise<GithubRecapResponse | null> => {
    const cleaned = normalizeGithubInput(rawUsername);
    const validationError = validateGithubUsername(cleaned);

    if (validationError) {
      setError(validationError);
      return null;
    }

    setLoading(true);
    setError("");

    try {
      const year = new Date().getFullYear();
      const result = await fetchGithubRecap(cleaned, year);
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
    loadingStep: LOADING_STEPS[stepIndex] ?? LOADING_STEPS[0],
    error,
    clearError,
    generateRecap,
  };
}
