import type { GithubRecapData } from "@/types/github";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

export default function IntroCard({ data }: Props) {
  const { profile, activity } = data;
  const year = data.year ?? new Date().getFullYear();

  return (
    <article className="recap-card intro-card">
      <div className="card-topline">
        <span className="card-brand font-display">
          recaply<span>.</span>
        </span>
        <span className="card-number">GITHUB / {year}</span>
      </div>

      <div className="intro-visual">
        <div className="intro-orbit orbit-one" />
        <div className="intro-orbit orbit-two" />
        <div className="intro-avatar-wrap">
          <img
            src={profile.avatarUrl}
            alt={profile.username}
            crossOrigin="anonymous"
          />
          <span className="intro-github-icon" aria-hidden="true">
            <FiGithub />
          </span>
        </div>
        <span className="intro-star star-one" aria-hidden="true">
          ✳
        </span>
        <span className="intro-star star-two" aria-hidden="true">
          ✦
        </span>
        <span className="intro-star star-three" aria-hidden="true">
          ✧
        </span>
      </div>

      <div className="intro-identity">
        <span className="card-kicker">THIS YEAR BELONGED TO</span>
        <h2 className="font-display">{profile.name || profile.username}</h2>
        <a href={profile.profileUrl} target="_blank" rel="noreferrer">
          @{profile.username} <FiArrowUpRight />
        </a>
      </div>

      <div className="intro-contributions">
        <div>
          <strong className="font-display">
            {activity.totalContributions.toLocaleString("en-US")}
          </strong>
          <span>contributions</span>
        </div>
        <div className="contribution-caption">
          Your ideas didn&apos;t stay ideas.
          <br />
          You put them into code.
        </div>
      </div>

      <div className="card-bottomline">
        <span>YOUR YEAR IN CODE</span>
        <span>01 / 05</span>
      </div>
    </article>
  );
}
