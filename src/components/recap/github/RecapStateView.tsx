"use client";

import Link from "next/link";
import WinterScene from "@/components/common/WinterScene";
import "@/components/recap/github/github-recap.css";

interface RecapStateViewProps {
  mode: "loading" | "error";
  title?: string;
  message?: string;
}

export default function RecapStateView({
  mode,
  title,
  message,
}: RecapStateViewProps) {
  return (
    <main className="github-recap-page recap-state-page">
      <WinterScene />

      <div className="recap-state-shell">
        <Link href="/" className="recap-state-brand font-display">
          recaply<span>.</span>
        </Link>

        {mode === "loading" ? (
          <div className="recap-state-card" role="status" aria-live="polite">
            <div className="recap-skeleton-shimmer recap-skeleton-badge" />
            <div className="recap-skeleton-avatar" />
            <div className="recap-skeleton-shimmer recap-skeleton-title" />
            <div className="recap-skeleton-shimmer recap-skeleton-sub" />
            <div className="recap-skeleton-shimmer recap-skeleton-box" />
            <p className="recap-state-caption">
              {message || "Unwrapping your GitHub story..."}
            </p>
          </div>
        ) : (
          <div className="recap-state-card recap-state-error" role="alert">
            <span className="recap-state-emoji" aria-hidden="true">
              ❄️
            </span>
            <h2 className="font-display">
              {title || "Couldn't open this recap"}
            </h2>
            <p>
              {message ||
                "We couldn't find this recap, or the link may have expired."}
            </p>
            <Link href="/" className="recap-state-button">
              Create your own recap →
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
