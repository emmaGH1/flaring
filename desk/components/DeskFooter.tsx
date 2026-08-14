"use client";

import React from "react";
import { CHAIN_FACTS } from "@/lib/chain";
import { ExternalLink, Github } from "lucide-react";

export const DeskFooter: React.FC = () => {
  return (
    <footer className="relative mt-16 border-t border-ink/5 bg-surface">
      <div className="mx-auto max-w-[1480px] px-5 py-20 sm:px-8 lg:px-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
          The closing line
        </p>
        <p className="mt-6 font-display text-[2.75rem] font-black leading-[0.92] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[7.5rem]">
          Hold, never revert
          <span className="text-brand">.</span>
        </p>
        <p className="mt-6 max-w-2xl font-sans text-2xl italic text-body">
          A clearing desk for FXRP. Paid in XRP, settled on Flare.
        </p>

        <div className="mt-14 border-t border-ink/5" aria-hidden />

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-3xl font-black leading-none text-ink">
              flaring<span className="text-brand">.</span>
            </p>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
              A {CHAIN_FACTS.agencyName} build · Coston2 · Chain {CHAIN_FACTS.chainId}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
              Stack
            </p>
            <ul className="mt-3 space-y-1.5 text-sm font-medium text-ink">
              <li>Flare Smart Accounts</li>
              <li>FDC · Flare Data Connector</li>
              <li>XRPL · Testnet</li>
            </ul>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2 lg:items-end">
            <a
              href={CHAIN_FACTS.explorerBaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
            >
              Coston2 Explorer <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={CHAIN_FACTS.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
            >
              <Github className="h-3.5 w-3.5" /> Source on GitHub
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-ink/5" aria-hidden />

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50 sm:flex-row sm:items-center">
          <span>© 2026 · {CHAIN_FACTS.agencyName}</span>
          <span>Live on Flare Coston2 testnet</span>
        </div>
      </div>
    </footer>
  );
};
