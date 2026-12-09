import Link from "next/link";

import WinterScene from "@/components/common/WinterScene";
import "../components/recap/github/github-recap.css";

export default function NotFound() {
  return (
    <main className="github-recap-page not-found-page">
      <WinterScene showSnowfall />

      <div className="not-found-content">
        <div className="not-found-eyebrow">
          <span />
          A LITTLE DETOUR
          <span />
        </div>

        <div className="not-found-illustration" aria-hidden="true">
          <span className="not-found-star star-left">✦</span>
          <span className="not-found-star star-right">✧</span>
          <span className="not-found-snow snow-left">❄</span>
          <span className="not-found-snow snow-right">❄</span>

          <h1>404</h1>
          <div className="not-found-cloud">
            <span />
            <span />
            <span />
          </div>
        </div>

        <section className="not-found-message">
          <h2>Oops! You&apos;ve wandered off the map.</h2>

          <p>
            Looks like this page got lost somewhere in the snow. The recap
            you&apos;re looking for doesn&apos;t exist, or the link might be
            incorrect.
          </p>

          <Link href="/" className="not-found-button">
            Back to Recaply
            <span aria-hidden="true">→</span>
          </Link>

          <span className="not-found-note">
            Don&apos;t worry, there&apos;s plenty more to explore.
          </span>
        </section>

        <footer className="not-found-footer">
          <a
            href="https://hey-sainty.vercel.app/"
            target="_blank"
            rel="noopener"
          >
            <span>Designed and Developed with</span>
            <span className="creator-credit-heart">&hearts;</span>
            <span>by Priyanshu Chaurasiya</span>
          </a>
        </footer>
      </div>
    </main>
  );
}
