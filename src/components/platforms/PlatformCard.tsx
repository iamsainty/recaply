
import type { CSSProperties } from "react";
import type { Platform } from "@/types/platform";
import PlatformIcon from "./PlatformIcon";

interface PlatformCardProps {
  platform: Platform;
}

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
  const theme =
    platformThemes[platform.id as keyof typeof platformThemes];

  const available = platform.status === "available";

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
      className={`platform-card platform-card-${platform.id}`}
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
        </div>

        {/* Username form */}
        <form
          className="platform-card-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="platform-input-wrapper">
            <span className="platform-input-prefix">@</span>

            <input
              type="text"
              aria-label={`${platform.name} username`}
              placeholder={`${platform.name} username`}
              autoComplete="off"
              disabled={!available}
            />
          </div>

          <button type="button" disabled={!available}>
            <span>{available ? "Let's go" : "Coming Soon"}</span>
            {available && <span className="platform-button-arrow">↗</span>}
          </button>
        </form>
      </div>

      {/* Bottom decorative line */}
      <div className="platform-card-bottom-line" aria-hidden="true" />
    </article>
  );
}
