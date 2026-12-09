"use client";

import "./github-recap.css";
import Link from "next/link";
import { useMemo, useState } from "react";
import { FiArrowLeft, FiPlus } from "react-icons/fi";

import type { GithubRecapResponse } from "@/types/github";

import WinterScene from "@/components/common/WinterScene";
import GithubCardStack from "./GithubCardStack";
import GithubSharePanel from "./GithubSharePanel";
import GithubExportCards from "./GithubExportCards";
import GithubGetYoursPanel from "./GithubGetYoursPanel";

import IntroCard from "./cards/IntroCard";
import ActivityCard from "./cards/ActivityCard";
import BuilderCard from "./cards/BuilderCard";
import LanguagesCard from "./cards/LanguagesCard";
import FinaleCard from "./cards/FinaleCard";

interface Props {
  recap: GithubRecapResponse;
  isPublicView?: boolean;
}

export default function GithubRecap({ recap, isPublicView = false }: Props) {
  const { data } = recap;
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const year = data.year ?? new Date().getFullYear();

  const cards = useMemo(
    () => [
      <IntroCard key="intro" data={data} />,
      <ActivityCard key="activity" data={data} />,
      <BuilderCard key="builder" data={data} />,
      <LanguagesCard key="languages" data={data} />,
      <FinaleCard key="finale" data={data} />,
    ],
    [data]
  );

  return (
    <main className="github-recap-page">
      <WinterScene showSnowfall />

      <div className="recap-content">
        <nav className="recap-topbar" aria-label="Recap navigation">
          <Link href="/" className="recap-topbar-brand font-display">
            recaply<span>.</span>
          </Link>

          <Link href="/" className="recap-topbar-cta">
            {isPublicView ? (
              <>
                <FiPlus aria-hidden="true" />
                <span>Create yours</span>
              </>
            ) : (
              <>
                <FiArrowLeft aria-hidden="true" />
                <span>Try another username</span>
              </>
            )}
          </Link>
        </nav>

        <header className="recap-header">
          <h1 className="font-display">
            {isPublicView
              ? `${data.profile.username}'s year in commits`
              : "Your year in commits"}
          </h1>

          <p>
            {isPublicView
              ? "A year of building, creating and contributing."
              : "Five moments from everything you built."}
          </p>
        </header>

        <section className="recap-layout">
          <div className="recap-cards-column">
            <div className="recap-column-heading">
              <span>
                {isPublicView
                  ? `${data.profile.username}'s ${year} story`
                  : `Your ${year} story`}
              </span>
              <small>
                {String(activeCardIndex + 1).padStart(2, "0")} /{" "}
                {String(cards.length).padStart(2, "0")}
              </small>
            </div>

            <GithubCardStack
              cards={cards}
              onActiveChange={setActiveCardIndex}
            />

            <p className="recap-stack-hint">
              Swipe card, use keyboard arrows, or tap dots
            </p>
          </div>

          <div className="recap-share-column">
            {isPublicView ? (
              <GithubGetYoursPanel viewedUsername={data.profile.username} />
            ) : (
              <GithubSharePanel
                recapId={data.recapId}
                data={data}
                activeCardIndex={activeCardIndex}
              />
            )}
          </div>
        </section>

        <GithubExportCards cards={cards} />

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
      </div>
    </main>
  );
}
