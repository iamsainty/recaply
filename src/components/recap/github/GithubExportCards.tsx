"use client";

import type { ReactNode } from "react";

interface Props {
  cards: ReactNode[];
}

export default function GithubExportCards({ cards }: Props) {
  return (
    <div id="github-export-container" aria-hidden="true">
      {cards.map((card, index) => (
        <div key={index} className="github-export-card" data-export-card>
          {card}
        </div>
      ))}
    </div>
  );
}
