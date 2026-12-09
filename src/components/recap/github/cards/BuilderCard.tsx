import type { GithubRecapData } from "@/types/github";
import { FiGitBranch, FiGitCommit, FiStar } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

export default function BuilderCard({ data }: Props) {
  const { repositories, activity } = data;
  const topRepos = repositories.topRepositories.slice(0, 3);

  return (
    <article className="recap-card builder-card">
      <div className="card-topline">
        <span className="card-brand font-display">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE BUILDER</span>
      </div>

      <div className="card-heading">
        <span className="card-kicker">FROM REPOSITORIES TO REALITY</span>
        <h2 className="font-display">You made things happen.</h2>
      </div>

      <div className="builder-total">
        <strong className="font-display">
          {repositories.total.toLocaleString("en-US")}
        </strong>
        <span>
          repositories
          <br />
          in your universe
        </span>
        <FiGitBranch className="builder-decoration" aria-hidden="true" />
      </div>

      <div className="builder-mini-stats">
        <div>
          <FiGitCommit aria-hidden="true" />
          <div>
            <strong>{activity.totalCommits.toLocaleString("en-US")}</strong>
            <span>Commits</span>
          </div>
        </div>
        <div>
          <FiStar aria-hidden="true" />
          <div>
            <strong>{repositories.totalStars.toLocaleString("en-US")}</strong>
            <span>Stars</span>
          </div>
        </div>
        <div>
          <FiGitBranch aria-hidden="true" />
          <div>
            <strong>{repositories.totalForks.toLocaleString("en-US")}</strong>
            <span>Forks</span>
          </div>
        </div>
      </div>

      <div className="repository-section">
        <div className="repository-heading">
          <span className="card-kicker">MOST ACTIVE REPOSITORIES</span>
          <span>TOP 03</span>
        </div>

        {topRepos.length > 0 ? (
          <div className="repository-list">
            {topRepos.map((repo, index) => (
              <a
                href={repo.url || `https://github.com/${repo.name}`}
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
                <span className="repository-commits">
                  {repo.commits.toLocaleString("en-US")} commits
                </span>
              </a>
            ))}
          </div>
        ) : (
          <div className="repository-empty">
            Public repository commit breakdown wasn&apos;t available this year.
          </div>
        )}
      </div>

      <div className="card-bottomline">
        <span>BUILT WITH INTENTION</span>
        <span>03 / 05</span>
      </div>
    </article>
  );
}
