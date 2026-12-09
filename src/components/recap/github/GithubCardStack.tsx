"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface Props {
  cards: ReactNode[];
  onActiveChange?: (index: number) => void;
}

const SWIPE_THRESHOLD_PX = 48;

export default function GithubCardStack({ cards, onActiveChange }: Props) {
  const [order, setOrder] = useState(() => cards.map((_, index) => index));
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerStart = useRef<{ x: number; y: number; pointerId: number } | null>(
    null
  );

  const activeIndex = order[0] ?? 0;

  useEffect(() => {
    onActiveChange?.(activeIndex);
  }, [activeIndex, onActiveChange]);

  const nextCard = useCallback(() => {
    setOrder((current) => {
      if (current.length <= 1) return current;
      return [...current.slice(1), current[0]];
    });
  }, []);

  const previousCard = useCallback(() => {
    setOrder((current) => {
      if (current.length <= 1) return current;
      return [current[current.length - 1], ...current.slice(0, -1)];
    });
  }, []);

  const goToCard = useCallback((targetCardIndex: number) => {
    setOrder((current) => {
      const pos = current.indexOf(targetCardIndex);
      if (pos <= 0) return current;
      return [...current.slice(pos), ...current.slice(0, pos)];
    });
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        nextCard();
      } else if (event.key === "ArrowLeft") {
        previousCard();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextCard, previousCard]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button")) {
      return;
    }

    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      setDragX(Math.max(-140, Math.min(140, deltaX)));
    }
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;

    if (event.currentTarget.hasPointerCapture(pointerStart.current.pointerId)) {
      event.currentTarget.releasePointerCapture(pointerStart.current.pointerId);
    }

    pointerStart.current = null;
    setIsDragging(false);
    setDragX(0);

    if (
      Math.abs(deltaX) < SWIPE_THRESHOLD_PX ||
      Math.abs(deltaX) < Math.abs(deltaY)
    ) {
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
    setIsDragging(false);
    setDragX(0);
  }

  if (!cards.length) return null;

  return (
    <div className="card-stack-wrapper">
      {/* Story progress bar */}
      <div className="story-progress-bar" role="tablist" aria-label="Recap cards">
        {cards.map((_, cardIndex) => {
          const isActive = cardIndex === activeIndex;
          const isSeen = cardIndex < activeIndex;
          return (
            <button
              key={cardIndex}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Jump to card ${cardIndex + 1} of ${cards.length}`}
              className={`story-progress-segment ${isActive ? "active" : ""} ${
                isSeen ? "seen" : ""
              }`}
              onClick={() => goToCard(cardIndex)}
            />
          );
        })}
      </div>

      <div
        className="github-card-stack"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={handlePointerCancel}
      >
        {order.map((cardIndex, position) => {
          const depth = position;
          const isTop = depth === 0;
          const liveDragX = isTop ? dragX : 0;
          const liveRotate = isTop ? dragX * 0.045 : depth % 2 === 0 ? depth * 1.3 : -depth * 1.3;

          return (
            <div
              className={`stack-card stack-card-${depth} ${
                isTop && isDragging ? "is-dragging" : ""
              }`}
              key={cardIndex}
              data-recap-card
              data-active={isTop ? "true" : "false"}
              style={{
                zIndex: cards.length - position,
                transform: `
                  translate3d(${depth * 5 + liveDragX}px, ${depth * 9}px, 0)
                  rotate(${liveRotate}deg)
                  scale(${1 - depth * 0.035})
                `,
                opacity: depth > 2 ? 0 : 1,
                pointerEvents: isTop ? "auto" : "none",
              }}
              aria-hidden={!isTop}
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
          {cards.map((_, cardIndex) => {
            const isActive = cardIndex === activeIndex;
            return (
              <button
                key={cardIndex}
                type="button"
                className={`stack-dot ${isActive ? "active" : ""}`}
                onClick={() => goToCard(cardIndex)}
                aria-label={`Show card ${cardIndex + 1}`}
                aria-current={isActive ? "step" : undefined}
              />
            );
          })}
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
