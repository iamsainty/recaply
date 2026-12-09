import { useState, type CSSProperties, type SyntheticEvent } from "react";
import { useRouter } from "next/navigation";
import { FiArrowUpRight, FiLoader } from "react-icons/fi";

import type { Platform } from "@/types/platform";
import PlatformIcon from "./PlatformIcon";
import { usePlatformRecap } from "@/hooks/platforms/usePlatformRecap";
import { storeGithubRecap } from "@/utils/storage/recap";

interface PlatformCardProps {
  platform: Platform;
}

const SAMPLE_USERNAMES = ["iamsainty", "shadcn"];

const platformThemes = {
  github: {
    accent: "#7189C9",
    accentDark: "#49669F",
    soft: "#EAF1FC",
    glow: "#D9E6FA",
    button: "#5879B8",
    buttonHover: "#45669F",
    label: "YOUR CODE, YOUR JOURNEY",
  },
  leetcode: {
    accent: "#D99A59",
    accentDark: "#A96D35",
    soft: "#FFF3E4",
    glow: "#FBE6CD",
    button: "#C98A4C",
    buttonHover: "#AD7139",
    label: "EVERY PROBLEM COUNTS",
  },
};

export default function PlatformCard({ platform }: PlatformCardProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const { loading, loadingStep, error, clearError, generateRecap } =
    usePlatformRecap();

  const available = platform.status === "available";
  const theme = platformThemes[platform.id as keyof typeof platformThemes];

  async function submitUsername(targetUsername: string) {
    if (!available || loading) return;

    const recap = await generateRecap(targetUsername);
    if (recap) {
      await storeGithubRecap(recap);
      router.push(`/github/recap-${recap.data.recapId}`);
    }
  }

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitUsername(username);
  };

  const style = {
    "--card-accent": theme.accent,
    "--card-accent-dark": theme.accentDark,
    "--card-soft": theme.soft,
    "--card-glow": theme.glow,
    "--card-button": theme.button,
    "--card-button-hover": theme.buttonHover,
  } as CSSProperties;

  return (
    <article
      className={`platform-card platform-card-${platform.id} ${
        !available ? "platform-card-soon" : ""
      }`}
      style={style}
    >
      {/* Decorative winter elements */}
      <div className="platform-card-decoration" aria-hidden="true">
        <span className="card-decoration-circle" />
        <span className="card-decoration-snow snow-one">✳</span>
        <span className="card-decoration-snow snow-two">✦</span>
        <span className="card-decoration-snow snow-three">✧</span>
      </div>

      <div className="platform-card-content">
        {/* Card heading */}
        <div className="platform-card-heading">
          <div className="platform-card-brand">
            <div className="platform-card-icon">
              <PlatformIcon platform={platform.id} />
            </div>

            <div className="platform-card-name">
              <h2>{platform.name}</h2>
              <span>{theme.label}</span>
            </div>
          </div>

          <span
            className={`platform-status-pill ${
              available ? "status-live" : "status-soon"
            }`}
          >
            {available ? "2026 Live" : "Coming soon"}
          </span>
        </div>

        {/* Username form */}
        <form className="platform-card-form" onSubmit={handleSubmit}>
          <div className="platform-input-wrapper">
            <span className="platform-input-prefix" aria-hidden="true">
              @
            </span>

            <input
              type="text"
              aria-label={`${platform.name} username`}
              placeholder={
                available
                  ? "Enter username or GitHub URL"
                  : `${platform.name} recap arriving soon`
              }
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) clearError();
              }}
              disabled={!available || loading}
            />
          </div>

          <button type="submit" disabled={!available || loading}>
            {loading ? (
              <>
                <FiLoader className="platform-spinner" aria-hidden="true" />
                <span>Wrapping</span>
              </>
            ) : (
              <>
                <span>{available ? "Unwrap" : "Soon"}</span>
                {available && (
                  <FiArrowUpRight
                    className="platform-button-arrow"
                    aria-hidden="true"
                  />
                )}
              </>
            )}
          </button>
        </form>

        {available && loading && (
          <p className="platform-loading-status" aria-live="polite">
            {loadingStep}
          </p>
        )}

        {available && !loading && (
          <div className="platform-examples">
            <span>Try an example:</span>
            {SAMPLE_USERNAMES.map((sample) => (
              <button
                key={sample}
                type="button"
                className="platform-example-chip"
                onClick={() => {
                  setUsername(sample);
                  clearError();
                  void submitUsername(sample);
                }}
              >
                @{sample}
              </button>
            ))}
          </div>
        )}
      </div>

      {error && (
        <p className="platform-card-error" role="alert">
          {error}
        </p>
      )}

      {/* Bottom decorative line */}
      <div className="platform-card-bottom-line" aria-hidden="true" />
    </article>
  );
}
