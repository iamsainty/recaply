import type { GithubRecapData } from "@/types/github";
import { FiCode } from "react-icons/fi";

interface Props {
  data: GithubRecapData;
}

const languageColors = ["#e9b76f", "#72a9d1", "#d99c9c", "#91b99c", "#a89bd0"];

export default function LanguagesCard({ data }: Props) {
  const languages = data.languages.slice(0, 5);
  const topLanguage = languages[0];

  return (
    <article className="recap-card languages-card">
      <div className="card-topline">
        <span className="card-brand">
          recaply<span>.</span>
        </span>
        <span className="card-number">THE TOOLKIT</span>
      </div>

      <div className="card-heading">
        <span className="card-kicker">YOUR CODE HAD A VOCABULARY</span>
        <h2>Fluent in building.</h2>
      </div>

      <div className="language-hero">
        <div className="language-hero-icon">
          <FiCode />
        </div>
        <div>
          <span className="card-kicker">YOUR TOP LANGUAGE</span>
          <strong>{topLanguage?.name ?? "Not available"}</strong>
          <span>{topLanguage?.percentage.toFixed(1) ?? "0"}% of your code</span>
        </div>
      </div>

      <div className="language-composition">
        <div className="language-composition-bar">
          {languages.map((language, index) => (
            <span
              key={language.name}
              style={{
                width: `${Math.max(0, language.percentage)}%`,
                background: languageColors[index],
              }}
              title={`${language.name}: ${language.percentage.toFixed(1)}%`}
            />
          ))}
        </div>
      </div>

      <div className="language-list">
        {languages.map((language, index) => (
          <div className="language-item" key={language.name}>
            <span
              className="language-dot"
              style={{ background: languageColors[index] }}
            />
            <span className="language-name">{language.name}</span>
            <strong>{language.percentage.toFixed(1)}%</strong>
          </div>
        ))}
      </div>

      <div className="card-bottomline">
        <span>DIFFERENT LANGUAGES. ONE CREATOR.</span>
        <span>04 / 05</span>
      </div>
    </article>
  );
}
