import type { GithubRecapData } from "@/types/github";
import { FiCode } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

const languageColors = ["#e5a952", "#5d9ec9", "#d6848b", "#77ad89", "#9b8bc9"];

export default function LanguagesCard({ data }: Props) {
  const languages = data.languages.slice(0, 5);
  const topLanguage = languages[0];

  const totalShownPct = languages.reduce(
    (sum, lang) => sum + Math.max(0, lang.percentage),
    0
  );
  const otherPct = Math.max(0, Number((100 - totalShownPct).toFixed(1)));

  return (
    <article className="recap-card languages-card">
      <div className="card-topline">
        <span className="card-brand font-display">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE TOOLKIT</span>
      </div>

      <div className="card-heading">
        <span className="card-kicker">YOUR CODE HAD A VOCABULARY</span>
        <h2 className="font-display">Fluent in building.</h2>
      </div>

      <div className="language-hero">
        <div className="language-hero-icon" aria-hidden="true">
          <FiCode />
        </div>
        <div>
          <span className="card-kicker">YOUR TOP LANGUAGE</span>
          <strong className="font-display">
            {topLanguage?.name ?? "No public code yet"}
          </strong>
          <span>
            {topLanguage
              ? `${topLanguage.percentage.toFixed(1)}% of your public code`
              : "Push a public repository to unlock language insights"}
          </span>
        </div>
      </div>

      {languages.length > 0 ? (
        <>
          <div className="language-composition">
            <div className="language-composition-bar">
              {languages.map((language, index) => (
                <span
                  key={language.name}
                  style={{
                    width: `${Math.max(2, language.percentage)}%`,
                    background: languageColors[index % languageColors.length],
                  }}
                  title={`${language.name}: ${language.percentage.toFixed(1)}%`}
                />
              ))}
              {otherPct >= 1 && (
                <span
                  style={{
                    width: `${otherPct}%`,
                    background: "#cfdce4",
                  }}
                  title={`Other: ${otherPct}%`}
                />
              )}
            </div>
          </div>

          <div className="language-list">
            {languages.map((language, index) => (
              <div className="language-item" key={language.name}>
                <span
                  className="language-dot"
                  style={{
                    background: languageColors[index % languageColors.length],
                  }}
                />
                <span className="language-name">{language.name}</span>
                <strong>{language.percentage.toFixed(1)}%</strong>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="repository-empty">
          No language breakdown found across public repositories.
        </div>
      )}

      <div className="card-bottomline">
        <span>DIFFERENT LANGUAGES. ONE CREATOR.</span>
        <span>04 / 05</span>
      </div>
    </article>
  );
}
