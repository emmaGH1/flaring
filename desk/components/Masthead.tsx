"use client";

import React from "react";

const links = [
  { id: "story", label: "How it works" },
  { id: "desk", label: "The desk" },
  { id: "proof", label: "Proof" },
  { id: "next", label: "Roadmap" },
];

export const Masthead: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-container/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="font-display text-[22px] font-bold leading-none tracking-tight text-ink"
        >
          flaring<span className="text-brand">.</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50 transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#desk"
          className="rounded-full bg-ink px-5 py-2 text-[11px] font-bold uppercase tracking-[0.05em] text-surface transition-colors hover:bg-ink/90"
        >
          Open desk
        </a>
      </div>
    </header>
  );
};
