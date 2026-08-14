"use client";

import React, { useState } from "react";
import { PaymentEvent } from "@/lib/types";
import { CHAIN_FACTS, shortenAddress, shortenTx } from "@/lib/chain";
import { RefreshCw, ExternalLink } from "lucide-react";

interface LiveLedgerFeedProps {
  events: PaymentEvent[];
  isRefreshing: boolean;
  onRefresh: () => void;
  source: string;
}

export const LiveLedgerFeed: React.FC<LiveLedgerFeedProps> = ({
  events,
  isRefreshing,
  onRefresh,
  source,
}) => {
  const [filter, setFilter] = useState<"all" | "released" | "held">("all");

  const filteredEvents = events.filter((e) => {
    if (filter === "all") return true;
    return e.kind === filter;
  });

  return (
    <section>
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xl font-black tracking-tight text-ink sm:text-2xl">
            Live Coston2 events
          </h3>
          <p className="mt-0.5 text-[13px] text-ink/50">
            {source === "coston2_live" ? "Streaming from Coston2." : "Synced from Coston2."} No reverts on limit.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-ink/10 bg-surface p-0.5 text-[11px] font-bold uppercase tracking-[0.05em]">
            <button
              onClick={() => setFilter("all")}
              className={`whitespace-nowrap rounded-full px-3 py-1 transition-colors ${
                filter === "all"
                  ? "bg-ink text-surface"
                  : "text-ink/50 hover:text-ink"
              }`}
            >
              All ({events.length})
            </button>
            <button
              onClick={() => setFilter("released")}
              className={`whitespace-nowrap rounded-full px-3 py-1 transition-colors ${
                filter === "released"
                  ? "bg-ink text-surface"
                  : "text-ink/50 hover:text-ink"
              }`}
            >
              Released
            </button>
            <button
              onClick={() => setFilter("held")}
              className={`whitespace-nowrap rounded-full px-3 py-1 transition-colors ${
                filter === "held"
                  ? "bg-brand text-surface"
                  : "text-ink/50 hover:text-ink"
              }`}
            >
              Held
            </button>
          </div>

          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.05em] text-ink transition-colors hover:border-ink/30 disabled:opacity-50"
            title="Poll Coston2 block logs"
          >
            <RefreshCw
              className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`}
            />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[20px] border border-ink/5 bg-surface shadow-card">
        <table className="min-w-[760px] w-full text-left text-[13px]">
          <thead className="border-b border-ink/5 text-[11px] font-bold uppercase tracking-[0.05em] text-ink/50">
            <tr>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Contractor / Recipient</th>
              <th className="px-4 py-3">Memo / Ref</th>
              <th className="px-4 py-3">Coston2 Tx</th>
              <th className="px-4 py-3 text-right">XRPL Hash</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/5 text-ink">
            {filteredEvents.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-ink/50">
                  No matching clearance events recorded.
                </td>
              </tr>
            ) : (
              filteredEvents.map((evt) => {
                const isHeld = evt.kind === "held";

                return (
                  <tr
                    key={evt.id}
                    className="transition-colors hover:bg-container/50"
                  >
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] ${
                          isHeld
                            ? "bg-brand/10 text-brand"
                            : "bg-released/10 text-released"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isHeld ? "bg-brand" : "bg-released"
                          }`}
                          aria-hidden
                        />
                        {isHeld ? "Held" : "Released"}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 font-display text-base font-black tabular-nums">
                      {evt.amount} FXRP
                    </td>

                    <td className="whitespace-nowrap px-4 py-3">
                      <div className="flex flex-col">
                        <span className="font-medium text-ink">
                          {evt.contractorName}
                        </span>
                        <a
                          href={`${CHAIN_FACTS.explorerBaseUrl}/address/${evt.recipient}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-ink/50 transition-colors hover:text-brand"
                        >
                          {shortenAddress(evt.recipient, 4)}
                          <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                        </a>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-body">
                      <span className="text-[12px]">{evt.memoDescription}</span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3">
                      <a
                        href={`${CHAIN_FACTS.explorerBaseUrl}/tx/${evt.txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-ink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
                      >
                        {shortenTx(evt.txHash, 4)}
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </td>

                    <td className="whitespace-nowrap px-4 py-3 text-right">
                      {evt.xrplTxHash ? (
                        <a
                          href={`${CHAIN_FACTS.xrplTestnetExplorer}/transactions/${evt.xrplTxHash}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-body underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
                        >
                          {shortenTx(evt.xrplTxHash, 4)}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ) : (
                        <span className="text-ink/40">—</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
