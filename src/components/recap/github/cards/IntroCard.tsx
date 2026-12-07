import type { GithubRecapData } from "@/types/github";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

export default function IntroCard({ data }: Props) {
  const { profile, activity } = data;

  return (
    <article className="recap-card intro-card">
      <div className="card-topline">
        <span className="card-brand">
          recaply<span>.</span>
        </span>
        <span className="card-number">GITHUB / 2026</span>
      </div>

      <div className="intro-visual">
        <div className="intro-orbit orbit-one" />
        <div className="intro-orbit orbit-two" />
        <div className="intro-avatar-wrap">
          <img src={profile.avatarUrl} alt={profile.username} />
          <span className="intro-github-icon">
            <FiGithub />
          </span>
        </div>
        <span className="intro-star star-one">✳</span>
        <span className="intro-star star-two">✦</span>
        <span className="intro-star star-three">✧</span>
      </div>

      <div className="intro-identity">
        <span className="card-kicker">THIS YEAR BELONGED TO</span>
        <h2>{profile.name || profile.username}</h2>
        <a href={profile.profileUrl} target="_blank" rel="noreferrer">
          @{profile.username} <FiArrowUpRight />
        </a>
      </div>

      <div className="intro-contributions">
        <div>
          <strong>{activity.totalContributions.toLocaleString("en-IN")}</strong>
          <span>contributions</span>
        </div>
        <div className="contribution-caption">
          Your ideas didn't stay ideas.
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
