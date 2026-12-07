import type { GithubRecapData } from "@/types/github";
import {
  FiCalendar,
  FiGitCommit,
  FiGitPullRequest,
  FiZap,
} from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

export default function ActivityCard({ data }: Props) {
  const { activity } = data;

  const activeDate = activity.mostActiveDay?.date
    ? new Date(activity.mostActiveDay.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
      })
    : "—";

  return (
    <article className="recap-card activity-card">
      <div className="card-topline">
        <span className="card-brand">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE CONSISTENCY</span>
      </div>

      <div className="card-heading">
        <span className="card-kicker">YOU KEPT SHOWING UP</span>
        <h2>Progress, one day at a time.</h2>
      </div>

      <div className="activity-hero-stat">
        <div className="activity-stat-number">
          {activity.activeDays}
          <span>days</span>
        </div>
        <div className="activity-stat-description">
          <FiCalendar />
          <span>
            Spent contributing
            <br />
            to your GitHub journey
          </span>
        </div>
      </div>

      <div className="activity-metrics">
        <div className="activity-metric">
          <span className="metric-icon">
            <FiGitCommit />
          </span>
          <div>
            <strong>{activity.totalCommits.toLocaleString("en-IN")}</strong>
            <span>Commits</span>
          </div>
        </div>

        <div className="activity-metric">
          <span className="metric-icon">
            <FiGitPullRequest />
          </span>
          <div>
            <strong>{activity.totalPullRequests}</strong>
            <span>Pull requests</span>
          </div>
        </div>

        <div className="activity-metric">
          <span className="metric-icon">
            <FiZap />
          </span>
          <div>
            <strong>{activity.longestStreak}</strong>
            <span>Day best streak</span>
          </div>
        </div>
      </div>

      <div className="activity-highlight">
        <div className="highlight-icon">
          <FiZap />
        </div>
        <div>
          <span className="card-kicker">YOUR BIGGEST DAY</span>
          <strong>
            {activity.mostActiveDay?.contributions ?? 0} contributions
          </strong>
          <span>{activeDate}</span>
        </div>
      </div>

      <div className="card-bottomline">
        <span>SHOWING UP ADDS UP</span>
        <span>02 / 05</span>
      </div>
    </article>
  );
}
