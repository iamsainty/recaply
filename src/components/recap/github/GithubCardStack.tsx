"use client";

import { useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface Props {
  cards: ReactNode[];
}

export default function GithubCardStack({ cards }: Props) {
  const [order, setOrder] = useState(() => cards.map((_, index) => index));

  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  function nextCard() {
    setOrder((current) => {
      if (current.length <= 1) return current;
      return [...current.slice(1), current[0]];
    });
  }

  function previousCard() {
    setOrder((current) => {
      if (current.length <= 1) return current;
      return [current[current.length - 1], ...current.slice(0, -1)];
    });
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;

    pointerStart.current = null;

    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) {
      return;
    }

    if (deltaX < 0) {
      nextCard();
    } else {
      previousCard();
    }
  }

  function handlePointerCancel() {
    pointerStart.current = null;
  }

  if (!cards.length) return null;

  return (
    <div className="card-stack-wrapper">
      <div
        className="github-card-stack"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        {order.map((cardIndex, position) => {
          const depth = position;

          return (
            <div
              className={`stack-card stack-card-${depth}`}
              key={cardIndex}
              data-recap-card
              data-active={depth === 0 ? "true" : "false"}
              style={{
                zIndex: cards.length - position,
                transform: `
                  translateY(${depth * 9}px)
                  translateX(${depth * 5}px)
                  rotate(${depth % 2 === 0 ? depth * 1.2 : -depth * 1.2}deg)
                  scale(${1 - depth * 0.035})
                `,
                opacity: depth > 2 ? 0 : 1,
                pointerEvents: depth === 0 ? "auto" : "none",
              }}
              aria-hidden={depth !== 0}
            >
              {cards[cardIndex]}
            </div>
          );
        })}
      </div>

      <div className="card-stack-controls">
        <button
          type="button"
          className="stack-arrow"
          onClick={previousCard}
          aria-label="Previous recap card"
        >
          <FiChevronLeft />
        </button>

        <div className="stack-pagination">
          {order.map((cardIndex, index) => (
            <button
              key={cardIndex}
              type="button"
              className={`stack-dot ${index === 0 ? "active" : ""}`}
              onClick={() => {
                setOrder((current) => {
                  const targetIndex = current.indexOf(cardIndex);
                  return [
                    ...current.slice(targetIndex),
                    ...current.slice(0, targetIndex),
                  ];
                });
              }}
              aria-label={`Show card ${cardIndex + 1}`}
              aria-current={index === 0 ? "step" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className="stack-arrow"
          onClick={nextCard}
          aria-label="Next recap card"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
