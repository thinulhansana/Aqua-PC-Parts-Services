"use client";

import { useState, useEffect } from "react";

const disciplines = [
  "Data Engineering",
  "Frontend Design",
  "Studio Founder",
  "Product Development",
  "Motion Design",
];

export default function Ticker({ setMotionEnabled }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showText, setShowText] = useState(true);

  // Cycle every 5 seconds when motion is on
  useEffect(() => {
    if (!setMotionEnabled || !setMotionEnabled()) return;

    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % disciplines.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [setMotionEnabled]);

  return (
    <section className="relative py-12 bg-[var(--panel-bg)] border-t border-[var(--line)]/20">
      <div className="relative overflow-hidden">
        <div className="bg-gradient-to-r from-[var(--coral)] via-[var(--peach)] to-[var(--lilac)] min-h-[60px]">
          <span
            className="inline-flex items-center gap-2 px-2 rounded-md bg-[var(--ink)]/20 text-sm font-medium"
            style={{ animation: "ticker-loop 20s linear infinite" }}
          >
            {disciplines.map((discipline, i) => {
              const isActive = i === activeIndex;
              return (
                <span
                  key={discipline}
                  className={`
                    flex
                    ${
                      isActive
                        ? "animate-pulse border-l-2 border-[var(--lime)]"
                        : "opacity-60"
                    }
                  `}
                >
                  {discipline}
                  <span className="text-[1.2em]">✦</span>
                </span>
              );
            })}
          </span>
        </div>
      </div>
    </section>
  );
}