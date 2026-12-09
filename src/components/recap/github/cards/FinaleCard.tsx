import type { GithubRecapData } from "@/types/github";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

export function getDeveloperArchetype(data: GithubRecapData): {
  emoji: string;
  label: string;
} {
  const { activity, repositories } = data;

  if (activity.longestStreak >= 30) {
    return { emoji: "🔥", label: "Streak Machine" };
  }
  if (repositories.totalStars >= 100) {
    return { emoji: "⭐", label: "Open-Source Magnet" };
  }
  if (activity.totalPullRequests >= 30) {
    return { emoji: "🤝", label: "PR Collaborator" };
  }
  if (activity.totalCommits >= 500) {
    return { emoji: "🚀", label: "High-Velocity Shipper" };
  }
  if (activity.activeDays >= 100) {
    return { emoji: "🏔️", label: "Steady Climber" };
  }
  return { emoji: "❄️", label: "Winter Builder" };
}

export default function FinaleCard({ data }: Props) {
  const { profile, activity, repositories } = data;
  const archetype = getDeveloperArchetype(data);

  return (
    <article className="recap-card finale-card">
      <div className="card-topline">
        <span className="card-brand font-display">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE FINALE</span>
      </div>

      <div className="finale-art" aria-hidden="true">
        <div className="finale-sun" />
        <div className="finale-mountain finale-mountain-back" />
        <div className="finale-mountain finale-mountain-front" />
        <span className="finale-star finale-star-one">✦</span>
        <span className="finale-star finale-star-two">✧</span>
        <span className="finale-star finale-star-three">✳</span>
      </div>

      <div className="finale-content">
        <div className="finale-archetype-pill">
          <span aria-hidden="true">{archetype.emoji}</span>
          <span>{archetype.label}</span>
        </div>

        <span className="card-kicker">
          THAT&apos;S A WRAP, {profile.username.toUpperCase()}
        </span>
        <h2 className="font-display">
          Not a bad year
          <br />
          at all.
        </h2>
        <p>
          {activity.totalContributions.toLocaleString("en-US")} contributions.{" "}
          {repositories.total.toLocaleString("en-US")} repositories. Ideas
          brought to life.
        </p>
      </div>

      <div className="finale-summary">
        <div>
          <strong>{activity.totalCommits.toLocaleString("en-US")}</strong>
          <span>Commits</span>
        </div>
        <div>
          <strong>{activity.activeDays}</strong>
          <span>Active days</span>
        </div>
        <div>
          <strong>{repositories.totalStars.toLocaleString("en-US")}</strong>
          <span>Stars</span>
        </div>
      </div>

      <a
        href={profile.profileUrl}
        target="_blank"
        rel="noreferrer"
        className="finale-profile-link"
      >
        <FiGithub aria-hidden="true" />
        VIEW GITHUB PROFILE
        <FiArrowUpRight aria-hidden="true" />
      </a>

      <div className="card-bottomline">
        <span>MORE TO COME.</span>
        <span>05 / 05</span>
      </div>
    </article>
  );
}
