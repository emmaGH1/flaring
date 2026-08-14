"use client";

import React from "react";
import { PaymentEvent } from "@/lib/types";
import { CHAIN_FACTS, shortenAddress } from "@/lib/chain";
import { ExternalLink, RefreshCw } from "lucide-react";
import { LiveLedgerFeed } from "@/components/LiveLedgerFeed";

interface ProofProps {
  events: PaymentEvent[];
  isRefreshing: boolean;
  source: string;
  onRefresh: () => void;
}

export const Proof: React.FC<ProofProps> = ({
  events,
  isRefreshing,
  source,
  onRefresh,
}) => {
  const isLive = source === "coston2_live";

  return (
    <div className="mx-auto w-full max-w-[1480px]" data-reveal>
      <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-9">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
            Verified on-chain
          </p>
          <h2 className="mt-4 font-display text-4xl font-black leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
            Every payment resolves to a transaction.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-body">
            Live events from the policy contract on Flare Coston2. Open any address
            in the explorer.
          </p>
        </div>
        <div className="flex items-center gap-2 self-end lg:col-span-3 lg:justify-end">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.05em] text-ink/70">
            <span
              className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-released" : "bg-ink/30"}`}
              aria-hidden
            />
            {isLive ? "Live" : "Cached"}
          </span>
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.05em] text-ink transition-colors hover:border-ink/30 disabled:opacity-50"
          >
            <RefreshCw className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>Resync</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-[20px] border border-ink/5 bg-surface p-6 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
            Policy
          </p>
          <a
            href={`${CHAIN_FACTS.explorerBaseUrl}/address/${CHAIN_FACTS.policyAddress}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
          >
            {shortenAddress(CHAIN_FACTS.policyAddress, 5)} <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        <div className="rounded-[20px] border border-ink/5 bg-surface p-6 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
            Sender smart account
          </p>
          <a
            href={`${CHAIN_FACTS.explorerBaseUrl}/address/${CHAIN_FACTS.senderSmartAccount}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
          >
            {shortenAddress(CHAIN_FACTS.senderSmartAccount, 5)} <ExternalLink className="h-3 w-3" />
          </a>
          <p className="mt-2 text-[12px] font-medium text-ink/50">
            XRPL · {shortenAddress(CHAIN_FACTS.senderXrpl, 4)}
          </p>
        </div>
        <div className="rounded-[20px] border border-ink/5 bg-surface p-6 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
            Contractor smart account
          </p>
          <a
            href={`${CHAIN_FACTS.explorerBaseUrl}/address/${CHAIN_FACTS.contractorSmartAccount}`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
          >
            {shortenAddress(CHAIN_FACTS.contractorSmartAccount, 5)} <ExternalLink className="h-3 w-3" />
          </a>
          <p className="mt-2 text-[12px] font-medium text-ink/50">
            XRPL · {shortenAddress(CHAIN_FACTS.contractorXrpl, 4)}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <LiveLedgerFeed
          events={events}
          isRefreshing={isRefreshing}
          onRefresh={onRefresh}
          source={source}
        />
      </div>
    </div>
  );
};
