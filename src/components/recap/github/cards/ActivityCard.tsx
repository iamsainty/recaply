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
    ? new Date(`${activity.mostActiveDay.date}T00:00:00Z`).toLocaleDateString(
        "en-US",
        {
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        }
      )
    : "—";

  return (
    <article className="recap-card activity-card">
      <div className="card-topline">
        <span className="card-brand font-display">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE CONSISTENCY</span>
      </div>

      <div className="card-heading">
        <span className="card-kicker">YOU KEPT SHOWING UP</span>
        <h2 className="font-display">Progress, one day at a time.</h2>
      </div>

      <div className="activity-hero-stat">
        <div className="activity-stat-number font-display">
          {activity.activeDays}
          <span>active days</span>
        </div>
        <div className="activity-stat-description">
          <FiCalendar aria-hidden="true" />
          <span>
            Spent shipping &amp;
            <br />
            contributing on GitHub
          </span>
        </div>
      </div>

      <div className="activity-metrics">
        <div className="activity-metric">
          <span className="metric-icon" aria-hidden="true">
            <FiGitCommit />
          </span>
          <div>
            <strong>{activity.totalCommits.toLocaleString("en-US")}</strong>
            <span>Commits</span>
          </div>
        </div>

        <div className="activity-metric">
          <span className="metric-icon" aria-hidden="true">
            <FiGitPullRequest />
          </span>
          <div>
            <strong>
              {activity.totalPullRequests.toLocaleString("en-US")}
            </strong>
            <span>Pull requests</span>
          </div>
        </div>

        <div className="activity-metric">
          <span className="metric-icon" aria-hidden="true">
            <FiZap />
          </span>
          <div>
            <strong>{activity.longestStreak}d</strong>
            <span>Best streak</span>
          </div>
        </div>
      </div>

      <div className="activity-highlight">
        <div className="highlight-icon" aria-hidden="true">
          <FiZap />
        </div>
        <div>
          <span className="card-kicker">YOUR BIGGEST DAY</span>
          <strong>
            {(activity.mostActiveDay?.contributions ?? 0).toLocaleString("en-US")}{" "}
            contributions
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
