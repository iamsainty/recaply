"use client";

import PlatformGrid from "@/components/platforms/PlatformGrid";
import SantaIllustration from "../hero/SantaIllustration";
import WinterScene from "@/components/common/WinterScene";

export default function HeroSection() {
  return (
    <>
      <main className="winter-hero">
        <WinterScene showSnowfall />

        {/* Main content */}
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-intro">
              <div className="hero-eyebrow">
                <span className="hero-eyebrow-dot" />
                <span>2026 YEAR IN REVIEW</span>
              </div>
              <h1>Recaply</h1>
              <p>
                Turn your GitHub commits, streaks &amp; top languages into a
                shareable winter story.
              </p>
            </div>

            <PlatformGrid />
          </div>

          <div className="hero-right">
            <SantaIllustration />
          </div>
        </div>
        <footer className="not-found-footer desktop-footer">
          <a
            href="https://hey-sainty.vercel.app/"
            target="_blank"
            rel="noopener"
          >
            <span>
              Designed and Developed with &hearts; by Priyanshu Chaurasiya
            </span>
          </a>
        </footer>
      </main>

      <style jsx global>{`
        /* =====================================
           BASE
        ===================================== */

        .winter-hero {
          position: relative;
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          overflow: hidden;
          isolation: isolate;
          background: #c9e7f5;
          color: #29465d;
          padding: 0 5%;
        }

        .not-found-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding-bottom: 24px;
          color: #67879b;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.6px;
        }

        /* =====================================
           HERO LAYOUT
        ===================================== */

        .hero-content {
          position: relative;
          z-index: 4;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 40px;
          width: min(1200px, calc(100% - 80px));
          min-height: 100vh;
          min-height: 100svh;
          margin: 0 auto;
          padding: 44px 0 56px 0;
          padding-bottom: 0;
        }

        .hero-left {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: 540px;
          min-width: 0;
        }

        .hero-intro {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin: 0 0 32px;
        }

        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          align-self: flex-start;
          gap: 8px;
          padding: 6px 12px;
          border: 1px solid rgba(255, 255, 255, 0.88);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.55);
          backdrop-filter: blur(8px);
          color: #3f6c8a;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.4px;
        }

        .hero-eyebrow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4384a9;
          box-shadow: 0 0 0 3px rgba(67, 132, 169, 0.2);
        }

        .hero-intro h1 {
          margin: 0;
          font-family: var(--font-display), cursive;
          font-size: clamp(3.6rem, 6.2vw, 5.4rem);
          line-height: 1.02;
          color: #2c5270;
          text-shadow: 3px 4px 0 rgba(255, 255, 255, 0.72);
        }

        .hero-intro p {
          margin: 0;
          max-width: 460px;
          font-size: clamp(0.98rem, 1.5vw, 1.12rem);
          font-weight: 500;
          line-height: 1.55;
          color: #46667e;
        }

        /* =====================================
           PLATFORM LIST
        ===================================== */

        .platform-list {
          width: 100%;
        }

        .platform-list-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
          width: 100%;
        }

        /* =====================================
           PLATFORM CARD
        ===================================== */

        .platform-card {
          --card-accent: #7189c9;
          --card-accent-dark: #49669f;
          --card-soft: #eaf1fc;
          --card-glow: #d9e6fa;
          --card-button: #5879b8;
          --card-button-hover: #45669f;

          position: relative;
          isolation: isolate;
          overflow: hidden;
          width: 100%;
          padding: 20px 22px 18px;
          border: 1px solid rgba(255, 255, 255, 0.96);
          border-radius: 22px;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.97) 0%,
            rgba(246, 251, 255, 0.94) 100%
          );
          box-shadow: 0 12px 28px rgba(64, 112, 145, 0.12),
            0 2px 6px rgba(64, 112, 145, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 1);
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 220ms ease, border-color 220ms ease;
          animation: cardEnter 650ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .platform-card:nth-child(2) {
          animation-delay: 110ms;
        }

        .platform-card:not(.platform-card-soon):hover {
          transform: translateY(-3px);
          border-color: #ffffff;
          box-shadow: 0 18px 36px rgba(64, 112, 145, 0.16),
            0 4px 10px rgba(64, 112, 145, 0.08), inset 0 1px 0 #fff;
        }

        .platform-card-soon {
          opacity: 0.88;
        }

        /* Decorative background */

        .platform-card-decoration {
          position: absolute;
          z-index: -1;
          top: 0;
          right: 0;
          width: 145px;
          height: 115px;
          pointer-events: none;
        }

        .card-decoration-circle {
          position: absolute;
          top: -65px;
          right: -35px;
          width: 155px;
          height: 155px;
          border-radius: 50%;
          background: var(--card-glow);
          opacity: 0.7;
        }

        .card-decoration-snow {
          position: absolute;
          color: var(--card-accent);
          opacity: 0.42;
        }

        .snow-one {
          top: 27px;
          right: 30px;
          font-size: 21px;
        }

        .snow-two {
          top: 65px;
          right: 86px;
          font-size: 13px;
        }

        .snow-three {
          top: 13px;
          right: 90px;
          font-size: 15px;
        }

        /* Card content */

        .platform-card-content {
          position: relative;
          z-index: 1;
        }

        .platform-card-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin: 0 0 16px;
        }

        .platform-card-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }

        .platform-card-icon {
          display: grid;
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.95);
          border-radius: 15px;
          background: var(--card-soft);
          color: var(--card-accent-dark);
          font-size: 24px;
          box-shadow: 0 3px 9px rgba(73, 103, 132, 0.08);
        }

        .platform-card-name {
          min-width: 0;
        }

        .platform-card-name h2 {
          margin: 0;
          font-family: var(--font-display), cursive;
          color: #2f4d66;
          font-size: 21px;
          font-weight: 400;
          line-height: 1.15;
        }

        .platform-card-name > span {
          display: block;
          margin-top: 3px;
          color: var(--card-accent-dark);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.2px;
        }

        .platform-status-pill {
          flex-shrink: 0;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.6px;
          text-transform: uppercase;
        }

        .status-live {
          background: #e6f6ee;
          color: #22794d;
          border: 1px solid rgba(34, 121, 77, 0.16);
        }

        .status-soon {
          background: var(--card-soft);
          color: var(--card-accent-dark);
          border: 1px solid rgba(169, 109, 53, 0.18);
        }

        /* Username input */

        .platform-card-form {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .platform-input-wrapper {
          display: flex;
          align-items: center;
          min-width: 0;
          flex: 1;
          height: 46px;
          padding: 0 13px;
          border: 1.5px solid #dce9f1;
          border-radius: 13px;
          background: rgba(247, 251, 254, 0.92);
          transition: border-color 180ms ease, box-shadow 180ms ease,
            background 180ms ease;
        }

        .platform-input-wrapper:focus-within {
          border-color: var(--card-accent);
          background: #fff;
          box-shadow: 0 0 0 3px var(--card-soft);
        }

        .platform-input-prefix {
          margin-right: 7px;
          color: var(--card-accent);
          font-size: 15px;
          font-weight: 700;
          user-select: none;
        }

        .platform-input-wrapper input {
          width: 100%;
          min-width: 0;
          height: 100%;
          padding: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #2c4a63;
          font-size: 14px;
          font-weight: 600;
        }

        .platform-input-wrapper input::placeholder {
          color: #93a9b8;
          font-weight: 400;
        }

        .platform-input-wrapper input:disabled {
          cursor: not-allowed;
        }

        /* Action button */

        .platform-card-form button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-width: 108px;
          height: 46px;
          padding: 0 16px;
          border: 0;
          border-radius: 13px;
          background: var(--card-button);
          color: #fff;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 5px 14px var(--card-glow);
          transition: transform 180ms ease, background 180ms ease,
            box-shadow 180ms ease;
        }

        .platform-card-form button:not(:disabled):hover {
          transform: translateY(-2px);
          background: var(--card-button-hover);
          box-shadow: 0 8px 18px var(--card-glow);
        }

        .platform-card-form button:not(:disabled):active {
          transform: translateY(0);
        }

        .platform-card-form button:disabled {
          box-shadow: none;
          cursor: not-allowed;
          opacity: 0.65;
        }

        .platform-button-arrow {
          font-size: 16px;
          transition: transform 180ms ease;
        }

        .platform-card-form button:not(:disabled):hover .platform-button-arrow {
          transform: translate(2px, -2px);
        }

        .platform-spinner {
          font-size: 15px;
          animation: spin 0.9s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .platform-loading-status {
          margin: 10px 0 0;
          color: var(--card-accent-dark);
          font-size: 12px;
          font-weight: 600;
        }

        .platform-examples {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
          margin-top: 12px;
          font-size: 11px;
          color: #6f8ca0;
        }

        .platform-example-chip {
          padding: 4px 9px;
          border: 1px solid #dbe7f4;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.85);
          color: var(--card-accent-dark);
          font-size: 11px;
          font-weight: 600;
          transition: background 150ms ease, border-color 150ms ease,
            transform 150ms ease;
        }

        .platform-example-chip:hover {
          background: var(--card-soft);
          border-color: var(--card-accent);
          transform: translateY(-1px);
        }

        /* Bottom accent */

        .platform-card-bottom-line {
          position: absolute;
          right: 20px;
          bottom: 0;
          left: 20px;
          height: 2px;
          border-radius: 5px 5px 0 0;
          background: linear-gradient(
            90deg,
            transparent,
            var(--card-accent),
            transparent
          );
          opacity: 0.45;
        }

        .platform-card-error {
          margin: 10px 0 0;
          padding: 8px 11px;
          border-radius: 10px;
          background: #fdf1f2;
          border: 1px solid #f4cfd2;
          color: #b83d44;
          font-size: 12px;
          font-weight: 600;
          line-height: 1.4;
        }

        @keyframes cardEnter {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =====================================
           SANTA
        ===================================== */

        .hero-right {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-width: 0;
          height: 100%;
        }

        .santa-scene {
          position: relative;
          width: min(100%, 490px);
          margin: 0 auto;
          animation: santaFloat 5s ease-in-out infinite;
        }

        .santa-illustration {
          position: relative;
          z-index: 2;
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
          filter: drop-shadow(0 18px 16px rgba(64, 105, 130, 0.14));
        }

        .santa-callout {
          position: absolute;
          z-index: 4;
          top: 4%;
          right: -2%;
          padding: 13px 18px;
          border: 2px solid #ffffff;
          border-radius: 18px 18px 18px 5px;
          background: #ffffff;
          box-shadow: 0 12px 28px rgba(70, 116, 145, 0.15);
          transform: rotate(3deg);
          animation: calloutFloat 4s ease-in-out infinite;
        }

        .callout-small {
          display: block;
          color: #e2893b;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .santa-callout p {
          margin: 4px 0 0;
          color: #2f4f6a;
          font-size: 16px;
          line-height: 1.3;
        }

        .callout-pointer {
          position: absolute;
          bottom: -11px;
          left: 24px;
          width: 20px;
          height: 20px;
          border-right: 2px solid white;
          border-bottom: 2px solid white;
          background: white;
          transform: skewY(35deg) rotate(20deg);
        }

        .santa-sparkles {
          position: absolute;
          z-index: 3;
          inset: 0;
          pointer-events: none;
          color: #fff7d7;
        }

        .santa-sparkles span {
          position: absolute;
          animation: sparkle 2.5s ease-in-out infinite alternate;
        }

        .santa-sparkles span:nth-child(1) {
          top: 23%;
          left: 7%;
          font-size: 28px;
        }

        .santa-sparkles span:nth-child(2) {
          top: 42%;
          right: 4%;
          font-size: 32px;
          animation-delay: 0.7s;
        }

        .santa-sparkles span:nth-child(3) {
          bottom: 23%;
          left: 8%;
          font-size: 22px;
          animation-delay: 1.2s;
        }

        .santa-sparkles span:nth-child(4) {
          top: 13%;
          left: 35%;
          font-size: 22px;
          animation-delay: 0.4s;
        }

        .santa-ground-snow {
          position: absolute;
          z-index: 1;
          bottom: 5%;
          left: 13%;
          width: 75%;
          height: 35px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.75);
          filter: blur(10px);
        }

        @keyframes santaFloat {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes calloutFloat {
          0%,
          100% {
            transform: rotate(3deg) translateY(0);
          }
          50% {
            transform: rotate(3deg) translateY(-6px);
          }
        }

        @keyframes sparkle {
          from {
            opacity: 0.45;
            scale: 0.8;
          }
          to {
            opacity: 1;
            scale: 1.15;
          }
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (min-width: 768px) and (max-width: 1024px) {
          .hero-content {
            width: calc(100% - 56px);
            grid-template-columns: 1.15fr 0.85fr;
            gap: 24px;
          }

          .hero-intro {
            margin-bottom: 24px;
          }

          .platform-card {
            padding: 17px;
          }

          .santa-callout {
            right: 0;
            padding: 10px 14px;
          }

          .santa-callout p {
            font-size: 14px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 767px) {
          .hero-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 22px;
            width: 100%;
            min-height: auto;
            margin: 0;
            padding: 40px 18px 48px;
          }

          .hero-left {
            width: 100%;
            max-width: 480px;
          }

          .hero-intro {
            align-items: center;
            gap: 8px;
            margin: 0 0 24px;
            text-align: center;
          }

          .hero-eyebrow {
            align-self: center;
          }

          .hero-intro h1 {
            font-size: clamp(3.2rem, 13vw, 4.3rem);
          }

          .hero-intro p {
            font-size: 0.98rem;
          }

          .platform-card {
            padding: 16px;
            border-radius: 19px;
          }

          .platform-card-form {
            gap: 8px;
          }

          .platform-card-form button {
            min-width: 96px;
            padding: 0 12px;
          }

          .hero-right {
            width: 100%;
            height: auto;
            min-height: 0;
          }

          .santa-scene {
            width: min(76%, 270px);
          }

          .santa-callout {
            top: 2%;
            right: -6%;
            padding: 9px 12px;
          }

          .santa-callout p {
            font-size: 13px;
          }
        }

        @media (max-width: 380px) {
          .hero-content {
            padding: 32px 14px 40px;
          }

          .platform-card {
            padding: 14px;
          }

          .platform-card-form {
            flex-direction: column;
            align-items: stretch;
          }

          .platform-card-form button {
            width: 100%;
          }
        }

        /* =====================================
           SHORT DESKTOP SCREENS (e.g. 13" laptops)
        ===================================== */

        @media (min-width: 768px) and (max-height: 760px) {
          .hero-content {
            padding-top: 24px;
            padding-bottom: 28px;
          }

          .hero-intro {
            margin-bottom: 20px;
          }

          .hero-intro h1 {
            font-size: clamp(3.1rem, 5vw, 4.2rem);
          }

          .platform-card {
            padding: 16px 18px;
          }

          .santa-scene {
            max-width: 400px;
          }
        }

        /* =====================================
           ACCESSIBILITY
        ===================================== */

        @media (prefers-reduced-motion: reduce) {
          .santa-scene,
          .santa-callout,
          .santa-sparkles span,
          .platform-card,
          .platform-card-form button,
          .platform-button-arrow,
          .platform-spinner {
            animation: none !important;
            transition: none !important;
          }

          .platform-card:hover {
            transform: none;
          }
        }
      `}</style>
    </>
  );
}
