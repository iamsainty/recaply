import type { GithubRecapData } from "@/types/github";
import { FiGitBranch, FiGitCommit, FiStar } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

export default function BuilderCard({ data }: Props) {
  const { repositories, activity } = data;

  return (
    <article className="recap-card builder-card">
      <div className="card-topline">
        <span className="card-brand">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE BUILDER</span>
      </div>

      <div className="card-heading">
        <span className="card-kicker">FROM REPOSITORIES TO REALITY</span>
        <h2>You made things happen.</h2>
      </div>

      <div className="builder-total">
        <strong>{repositories.total}</strong>
        <span>
          repositories
          <br />
          in your universe
        </span>
        <FiGitBranch className="builder-decoration" />
      </div>

      <div className="builder-mini-stats">
        <div>
          <FiGitCommit />
          <strong>{activity.totalCommits.toLocaleString("en-IN")}</strong>
          <span>Commits</span>
        </div>
        <div>
          <FiStar />
          <strong>{repositories.totalStars}</strong>
          <span>Stars</span>
        </div>
        <div>
          <FiGitBranch />
          <strong>{repositories.totalForks}</strong>
          <span>Forks</span>
        </div>
      </div>

      <div className="repository-section">
        <div className="repository-heading">
          <span className="card-kicker">MOST ACTIVE REPOSITORIES</span>
          <span>TOP 03</span>
        </div>

        <div className="repository-list">
          {repositories.topRepositories.slice(0, 3).map((repo, index) => (
            <a
              href={`https://github.com/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              className="repository-item"
              key={repo.name}
            >
              <span className="repository-rank">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="repository-name">
                {repo.name.split("/").pop()}
              </span>
              <span className="repository-commits">{repo.commits}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="card-bottomline">
        <span>BUILT WITH INTENTION</span>
        <span>03 / 05</span>
      </div>
    </article>
  );
}
