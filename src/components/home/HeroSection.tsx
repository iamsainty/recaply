"use client";

import PlatformGrid from "@/components/platforms/PlatformGrid";
import SantaIllustration from "../hero/SantaIllustration";

export default function HeroSection() {
  return (
    <>
      <main className="winter-hero">
        {/* Background */}
        <div className="winter-sky" aria-hidden="true">
          <div className="sun-glow" />
          <div className="sun" />

          <div className="cloud cloud-one">
            <span />
            <span />
            <span />
          </div>

          <div className="cloud cloud-two">
            <span />
            <span />
            <span />
          </div>

          <div className="cloud cloud-three">
            <span />
            <span />
            <span />
          </div>

          {/* Distant mountains */}
          <svg
            className="mountain-layer mountain-far"
            viewBox="0 0 1440 430"
            preserveAspectRatio="none"
          >
            <path
              d="M0 340L140 205L240 278L425 75L580 245L730 100L890 260L1080 65L1240 235L1370 140L1440 220V430H0Z"
              fill="#B5D7E8"
            />
            <path
              d="M340 143L425 75L493 150L452 137L426 158L400 129L378 148Z"
              fill="#FFFFFF"
            />
            <path
              d="M665 157L730 100L800 177L762 160L731 183L708 158Z"
              fill="#FFFFFF"
            />
            <path
              d="M1014 125L1080 65L1152 147L1110 132L1080 152L1055 124Z"
              fill="#FFFFFF"
            />
          </svg>

          {/* Near mountains */}
          <svg
            className="mountain-layer mountain-near"
            viewBox="0 0 1440 400"
            preserveAspectRatio="none"
          >
            <path
              d="M0 260L170 125L290 225L470 75L640 250L830 105L1010 245L1190 95L1350 225L1440 150V400H0Z"
              fill="#8FBBD2"
            />
            <path
              d="M405 124L470 75L532 143L495 131L469 153L445 128Z"
              fill="#F7FCFF"
            />
            <path
              d="M770 150L830 105L892 164L853 153L830 176L806 149Z"
              fill="#F7FCFF"
            />
            <path
              d="M1135 142L1190 95L1252 158L1216 146L1190 168L1166 143Z"
              fill="#F7FCFF"
            />
          </svg>
        </div>

        {/* Snowy ground */}
        <div className="snow-ground" aria-hidden="true">
          <div className="snow-hill snow-hill-one" />
          <div className="snow-hill snow-hill-two" />
          <div className="snow-ground-highlight" />
        </div>

        {/* Main content */}
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-intro">
              <h1>Recaply</h1>
              <p>See how far you've come.</p>
            </div>

            <PlatformGrid />
          </div>

          <div className="hero-right">
            <SantaIllustration />
          </div>
        </div>

        {/* Snowfall */}
        <div className="snowfall snowfall-back" aria-hidden="true" />
        <div className="snowfall snowfall-middle" aria-hidden="true" />
        <div className="snowfall snowfall-front" aria-hidden="true" />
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
        }

        /* =====================================
           SKY
        ===================================== */

        .winter-sky {
          position: absolute;
          inset: 0 0 20%;
          overflow: hidden;
          background: linear-gradient(
            180deg,
            #91d0ed 0%,
            #c4e8f7 48%,
            #e8f7fc 100%
          );
        }

        .sun-glow {
          position: absolute;
          top: 6%;
          left: 68%;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.28);
          filter: blur(55px);
        }

        .sun {
          position: absolute;
          top: 13%;
          left: 73%;
          width: 95px;
          height: 95px;
          border-radius: 50%;
          background: #fff4ce;
          box-shadow: 0 0 75px rgba(255, 247, 210, 0.7);
        }

        /* =====================================
           CLOUDS
        ===================================== */

        .cloud {
          position: absolute;
          display: flex;
          align-items: center;
          width: 150px;
          height: 45px;
          animation: cloudFloat 35s linear infinite alternate;
        }

        .cloud span {
          position: absolute;
          display: block;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
        }

        .cloud span:nth-child(1) {
          left: 15px;
          bottom: 0;
          width: 75px;
          height: 38px;
          border-radius: 35px;
        }

        .cloud span:nth-child(2) {
          left: 48px;
          bottom: 10px;
          width: 58px;
          height: 52px;
        }

        .cloud span:nth-child(3) {
          left: 83px;
          bottom: 0;
          width: 58px;
          height: 36px;
        }

        .cloud-one {
          top: 13%;
          left: 7%;
          transform: scale(1.1);
        }

        .cloud-two {
          top: 27%;
          left: 48%;
          transform: scale(0.8);
          animation-duration: 43s;
          animation-direction: alternate-reverse;
        }

        .cloud-three {
          top: 9%;
          left: 83%;
          transform: scale(1.35);
          animation-duration: 50s;
        }

        @keyframes cloudFloat {
          from {
            translate: -30px 0;
          }

          to {
            translate: 100px 0;
          }
        }

        /* =====================================
           MOUNTAINS
        ===================================== */

        .mountain-layer {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 65%;
        }

        .mountain-far {
          opacity: 0.9;
        }

        .mountain-near {
          height: 52%;
        }

        /* =====================================
           SNOW GROUND
        ===================================== */

        .snow-ground {
          position: absolute;
          z-index: 1;
          right: -5%;
          bottom: -12%;
          left: -5%;
          height: 43%;
          border-radius: 50% 50% 0 0 / 14% 14% 0 0;
          background: linear-gradient(
            180deg,
            #f9fdff 0%,
            #e9f6fc 60%,
            #d8edf7 100%
          );
          box-shadow: 0 -12px 35px rgba(255, 255, 255, 0.4);
        }

        .snow-hill {
          position: absolute;
          bottom: 60%;
          width: 55%;
          height: 75px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.8);
          filter: blur(1px);
        }

        .snow-hill-one {
          left: -10%;
          transform: rotate(-4deg);
        }

        .snow-hill-two {
          right: -10%;
          bottom: 48%;
          height: 110px;
          transform: rotate(4deg);
        }

        .snow-ground-highlight {
          position: absolute;
          top: 18%;
          left: 25%;
          width: 50%;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.45);
          filter: blur(20px);
        }

        /* =====================================
           HERO LAYOUT
        ===================================== */

        .hero-content {
          position: relative;
          z-index: 4;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 35px;
          width: min(1240px, calc(100% - 100px));
          min-height: 100vh;
          min-height: 100svh;
          margin: 0 auto;
          padding: 55px 0 65px;
        }

        .hero-left {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: 560px;
          min-width: 0;
        }

        .hero-intro {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin: 0 0 50px;
        }

        .hero-intro h1 {
          margin: 0;
          font-family: var(--font-display), cursive;
          font-size: clamp(4rem, 7vw, 6rem);
          line-height: 1;
          color: #315b7b;
          text-shadow: 3px 4px 0 #c5e2f2;
        }

        .hero-intro p {
          margin: 0;
          font-family: var(--font-display), cursive;
          font-size: clamp(1.1rem, 2vw, 1.4rem);
          font-weight: 600;
          letter-spacing: 0.2px;
          color: #49647b;
        }

        /* =====================================
           PLATFORM LIST
        ===================================== */

        .platform-list {
          width: 100%;
        }

        .platform-list-heading {
          display: flex;
          align-items: center;
          gap: 11px;
          margin-bottom: 14px;
        }

        .heading-snowflake {
          display: grid;
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          place-items: center;
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.75);
          color: #78a8c4;
          font-size: 19px;
          box-shadow: 0 4px 12px rgba(76, 126, 156, 0.09);
        }

        .platform-list-heading p {
          color: #527d96;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 1.6px;
        }

        .platform-list-heading > div > span {
          display: block;
          margin-top: 3px;
          color: #7895a7;
          font-size: 11px;
        }

        .platform-list-cards {
          display: flex;
          flex-direction: column;
          gap: 15px;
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
          width: 90%;
          padding: 19px 20px 17px;
          border: 1px solid rgba(255, 255, 255, 0.95);
          border-radius: 21px;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.98) 0%,
            rgba(245, 250, 255, 0.96) 100%
          );
          box-shadow: 0 9px 24px rgba(76, 121, 151, 0.12),
            0 2px 5px rgba(76, 121, 151, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 1);
          transition: transform 220ms ease, box-shadow 220ms ease,
            border-color 220ms ease;
          animation: cardEnter 650ms ease both;
        }

        .platform-card:nth-child(2) {
          animation-delay: 120ms;
        }

        .platform-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 1);
          box-shadow: 0 15px 32px rgba(76, 121, 151, 0.16),
            0 3px 8px rgba(76, 121, 151, 0.06), inset 0 1px 0 #fff;
        }

        .platform-card-github {
          --card-accent: #7189c9;
          --card-accent-dark: #49669f;
          --card-soft: #eaf1fc;
          --card-glow: #d9e6fa;
          --card-button: #5879b8;
          --card-button-hover: #45669f;
        }

        .platform-card-leetcode {
          --card-accent: #d99a59;
          --card-accent-dark: #a96d35;
          --card-soft: #fff3e4;
          --card-glow: #fbe6cd;
          --card-button: #c98a4c;
          --card-button-hover: #ad7139;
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
          opacity: 0.45;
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
          gap: 10px;
          margin: 0 0 20px;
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
          border: 1px solid rgba(255, 255, 255, 0.9);
          border-radius: 15px;
          background: var(--card-soft);
          color: var(--card-accent-dark);
          font-size: 24px;
          box-shadow: 0 3px 9px rgba(73, 103, 132, 0.06);
        }

        .platform-card-name {
          min-width: 0;
        }

        .platform-card-name h2 {
          color: #36546c;
          font-size: 22px;
          font-weight: 850;
          letter-spacing: -0.45px;
          line-height: 1.2;
        }

        .platform-card-name > span {
          display: block;
          margin-top: 4px;
          color: var(--card-accent-dark);
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 1.1px;
        }

        /* Username input */

        .platform-card-form {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .platform-input-wrapper {
          display: flex;
          align-items: center;
          min-width: 0;
          flex: 1;
          height: 43px;
          padding: 0 12px;
          border: 1px solid #e3edf3;
          border-radius: 12px;
          background: rgba(247, 251, 254, 0.9);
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
          font-size: 14px;
          font-weight: 800;
        }

        .platform-input-wrapper input {
          width: 100%;
          min-width: 0;
          height: 100%;
          padding: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #36546c;
          font-size: 16px;
          font-weight: 600;
        }

        .platform-input-wrapper input::placeholder {
          color: #a0b2bd;
          font-weight: 450;
        }

        .platform-input-wrapper input:disabled {
          cursor: not-allowed;
        }

        .platform-card-form input,
        .platform-input-wrapper input {
          font-family: var(--font-display), cursive !important;
          font-weight: 400 !important;
        }

        .platform-card-form input::placeholder,
        .platform-input-wrapper input::placeholder {
          font-family: var(--font-display), cursive !important;
          font-weight: 400 !important;
        }

        /* Action button */

        .platform-card-form button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-width: 105px;
          height: 43px;
          padding: 0 14px;
          border: 0;
          border-radius: 12px;
          background: var(--card-button);
          color: #fff;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 10px var(--card-glow);
          transition: transform 180ms ease, background 180ms ease,
            box-shadow 180ms ease;
        }

        .platform-card-form button:not(:disabled):hover {
          transform: translateY(-2px);
          background: var(--card-button-hover);
          box-shadow: 0 6px 14px var(--card-glow);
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
          font-size: 15px;
          line-height: 1;
          transition: transform 180ms ease;
        }

        .platform-card-form button:hover .platform-button-arrow {
          transform: translate(2px, -2px);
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
          opacity: 0.5;
        }

        .platform-card-error {
          margin-top: 8px;
          color: #c34e54;
          font-size: 12px;
          line-height: 1.4;
          font-family: var(--font-display), cursive;
        }

        /* Animation */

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
          width: min(100%, 550px);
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
          filter: drop-shadow(0 18px 16px rgba(64, 105, 130, 0.13));
        }

        .santa-callout {
          position: absolute;
          z-index: 4;
          top: 8%;
          right: -2%;
          padding: 17px 22px;
          border: 2px solid #ffffff;
          border-radius: 20px 20px 20px 5px;
          background: #ffffff;
          box-shadow: 0 12px 30px rgba(70, 116, 145, 0.15);
          transform: rotate(3deg);
          animation: calloutFloat 4s ease-in-out infinite;
        }

        .callout-small {
          color: #e89b55;
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1.5px;
        }

        .santa-callout p {
          margin-top: 6px;
          color: #34536c;
          font-family: var(--font-display), cursive;
          font-size: 20px;
          line-height: 1.35;
        }

        .callout-pointer {
          position: absolute;
          bottom: -13px;
          left: 26px;
          width: 23px;
          height: 23px;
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
           SNOWFALL
        ===================================== */

        .snowfall {
          position: absolute;
          z-index: 5;
          inset: -100px 0 0;
          pointer-events: none;
          background-repeat: repeat;
        }

        .snowfall-back {
          opacity: 0.45;
          background-image: radial-gradient(
            2px 2px at 40px 60px,
            #fff 99%,
            transparent
          );
          background-size: 170px 170px;
          animation: snowfall 18s linear infinite;
        }

        .snowfall-middle {
          opacity: 0.7;
          background-image: radial-gradient(
              3px 3px at 70px 90px,
              #fff 99%,
              transparent
            ),
            radial-gradient(2px 2px at 130px 30px, #fff 99%, transparent);
          background-size: 220px 220px, 180px 180px;
          animation: snowfall 13s linear infinite;
        }

        .snowfall-front {
          opacity: 0.85;
          background-image: radial-gradient(
              4px 4px at 50px 50px,
              #fff 99%,
              transparent
            ),
            radial-gradient(3px 3px at 150px 110px, #fff 99%, transparent);
          background-size: 280px 280px, 240px 240px;
          animation: snowfall 9s linear infinite;
        }

        @keyframes snowfall {
          from {
            background-position: 0 -100px;
          }

          to {
            background-position: 50px 100vh;
          }
        }

        /* =====================================
           TABLET
        ===================================== */

        @media (min-width: 768px) and (max-width: 1024px) {
          .hero-content {
            width: calc(100% - 64px);
            grid-template-columns: 1.1fr 0.9fr;
            gap: 18px;
          }

          .hero-intro {
            margin-bottom: 28px;
          }

          .hero-intro h1 {
            font-size: clamp(3.5rem, 7vw, 5rem);
          }

          .platform-card {
            width: 100%;
            padding: 16px;
          }

          .platform-card-form {
            gap: 7px;
          }

          .platform-card-form button {
            min-width: 88px;
            padding: 0 10px;
          }

          .santa-scene {
            width: 100%;
          }

          .santa-callout {
            right: 0;
            padding: 12px 15px;
          }
        }

        /* =====================================
           MOBILE
        ===================================== */

        @media (max-width: 767px) {
          .winter-hero {
            display: flex;
            flex-direction: column;
            min-height: 100svh;
            padding: 0;
            overflow: hidden;
          }

          .winter-sky {
            inset: 0;
          }

          .sun-glow {
            top: 3%;
            left: 55%;
            width: 250px;
            height: 250px;
          }

          .sun {
            top: 7%;
            left: 72%;
            width: 65px;
            height: 65px;
          }

          .cloud-one {
            top: 9%;
            left: -5%;
            transform: scale(0.75);
          }

          .cloud-two {
            top: 21%;
            left: 55%;
            transform: scale(0.6);
          }

          .cloud-three {
            display: none;
          }

          .mountain-layer {
            height: 38%;
          }

          .mountain-near {
            height: 30%;
          }

          .snow-ground {
            bottom: -5%;
            height: 23%;
          }

          .hero-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            width: 100%;
            min-height: auto;
            margin: 0;
            padding: 55px 20px 55px;
          }

          .hero-left {
            width: 100%;
            max-width: 480px;
          }

          .hero-intro {
            align-items: center;
            gap: 6px;
            margin: 0 0 28px;
            text-align: center;
          }

          .hero-intro h1 {
            font-size: clamp(3.4rem, 14vw, 4.5rem);
            line-height: 1.1;
          }

          .hero-intro p {
            font-size: 1.05rem;
          }

          .platform-list {
            width: 100%;
          }

          .platform-list-heading {
            margin-bottom: 12px;
          }

          .platform-list-cards {
            gap: 13px;
          }

          .platform-card {
            width: 100%;
            padding: 17px;
            border-radius: 19px;
          }

          .platform-card-heading {
            margin-bottom: 16px;
          }

          .platform-card-icon {
            width: 42px;
            height: 42px;
            border-radius: 13px;
            font-size: 21px;
          }

          .platform-card-name h2 {
            font-size: 20px;
          }

          .platform-card-form {
            gap: 8px;
          }

          .platform-input-wrapper {
            height: 45px;
            padding: 0 10px;
          }

          .platform-card-form button {
            min-width: 94px;
            height: 45px;
            padding: 0 10px;
            font-size: 10px;
          }

          .hero-right {
            width: 100%;
            height: auto;
            min-height: 0;
            margin-top: 5px;
          }

          .santa-scene {
            width: min(78%, 290px);
            max-width: 290px;
          }

          .santa-callout {
            top: 5%;
            right: -4%;
            padding: 10px 13px;
            border-radius: 15px 15px 15px 5px;
          }

          .santa-callout p {
            font-size: 15px;
          }

          .callout-small {
            font-size: 7px;
          }

          .santa-sparkles span:nth-child(1) {
            font-size: 20px;
          }

          .santa-sparkles span:nth-child(2) {
            font-size: 23px;
          }

          .santa-sparkles span:nth-child(3) {
            font-size: 17px;
          }

          .santa-sparkles span:nth-child(4) {
            font-size: 17px;
          }

          .snowfall-front {
            opacity: 0.55;
          }
        }

        /* =====================================
           VERY SMALL PHONES
        ===================================== */

        @media (max-width: 380px) {
          .hero-content {
            padding-right: 14px;
            padding-left: 14px;
          }

          .platform-card {
            padding: 14px;
          }

          .platform-card-name h2 {
            font-size: 18px;
          }

          .platform-card-form {
            gap: 6px;
          }

          .platform-card-form button {
            min-width: 82px;
            padding: 0 8px;
            font-size: 9px;
          }

          .platform-input-wrapper {
            padding: 0 8px;
          }

          .platform-input-wrapper input {
            font-size: 14px;
          }

          .santa-scene {
            width: min(85%, 260px);
          }
        }

        /* =====================================
           SHORT DESKTOP SCREENS
        ===================================== */

        @media (min-width: 768px) and (max-height: 760px) {
          .hero-content {
            padding-top: 25px;
            padding-bottom: 25px;
          }

          .hero-intro {
            margin-bottom: 18px;
          }

          .hero-intro h1 {
            margin-top: 12px;
            font-size: 46px;
          }

          .hero-intro > p {
            margin-top: 9px;
            font-size: 13px;
          }

          .platform-card {
            padding: 13px 17px;
          }

          .platform-card-form {
            margin-top: 10px;
          }

          .santa-scene {
            max-width: 440px;
          }
        }

        /* =====================================
           ACCESSIBILITY
        ===================================== */

        @media (prefers-reduced-motion: reduce) {
          .cloud,
          .santa-scene,
          .santa-callout,
          .santa-sparkles span,
          .snowfall,
          .platform-card,
          .platform-card-form button,
          .platform-button-arrow {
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
