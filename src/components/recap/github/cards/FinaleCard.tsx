import type { GithubRecapData } from "@/types/github";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

export default function FinaleCard({ data }: Props) {
  const { profile, activity, repositories } = data;

  return (
    <article className="recap-card finale-card">
      <div className="card-topline">
        <span className="card-brand">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE FINALE</span>
      </div>

      <div className="finale-art">
        <div className="finale-sun" />
        <div className="finale-mountain finale-mountain-back" />
        <div className="finale-mountain finale-mountain-front" />
        <span className="finale-star finale-star-one">✦</span>
        <span className="finale-star finale-star-two">✧</span>
        <span className="finale-star finale-star-three">✳</span>
      </div>

      <div className="finale-content">
        <span className="card-kicker">
          THAT'S A WRAP, {profile.username.toUpperCase()}
        </span>
        <h2>
          Not a bad year
          <br />
          at all.
        </h2>
        <p>
          {activity.totalContributions.toLocaleString("en-IN")} contributions.{" "}
          {repositories.total} repositories. A lot of ideas brought to life.
        </p>
      </div>

      <div className="finale-summary">
        <div>
          <strong>{activity.totalCommits.toLocaleString("en-IN")}</strong>
          <span>Commits</span>
        </div>
        <div>
          <strong>{activity.activeDays}</strong>
          <span>Active days</span>
        </div>
        <div>
          <strong>{repositories.totalStars}</strong>
          <span>Stars</span>
        </div>
      </div>

      <a
        href={profile.profileUrl}
        target="_blank"
        rel="noreferrer"
        className="finale-profile-link"
      >
        <FiGithub />
        VIEW GITHUB PROFILE
        <FiArrowUpRight />
      </a>

      <div className="card-bottomline">
        <span>MORE TO COME.</span>
        <span>05 / 05</span>
      </div>
    </article>
  );
}
