"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CHAIN_FACTS, shortenAddress, shortenTx } from "@/lib/chain";
import { SlipData } from "@/lib/types";

type Mode = "none" | "release_2" | "hold_10" | "summary";

interface WorkspaceProps {
  mode: Mode;
  slip: SlipData | null;
  cap: number;
  cleared: number;
  held: number;
  mounted: boolean;
  busy: boolean;
  onSend: (kind: "release" | "hold") => void;
}

export function Workspace({
  mode,
  slip,
  cap,
  cleared,
  held,
  mounted,
  busy,
  onSend,
}: WorkspaceProps) {
  const slipRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const laneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mounted || !slipRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slipEl = slipRef.current;
    const statusEl = statusRef.current;
    const ctx = gsap.context(() => {
      if (mode === "none") {
        gsap.set(slipEl, { autoAlpha: 0, xPercent: -20 });
        if (statusEl) gsap.set(statusEl, { autoAlpha: 0, scale: 0.8 });
        return;
      }
      if (mode === "release_2") {
        if (statusEl) gsap.set(statusEl, { autoAlpha: 1, scale: 1 });
        gsap.fromTo(
          slipEl,
          { autoAlpha: 0, xPercent: -70, rotate: -6, scale: 0.94 },
          {
            autoAlpha: 1,
            xPercent: 0,
            rotate: 0,
            scale: 1,
            duration: reduce ? 0.05 : 0.9,
            ease: "power3.out",
          },
        );
        return;
      }
      if (mode === "hold_10") {
        gsap.fromTo(
          slipEl,
          { autoAlpha: 0, xPercent: -70, rotate: -6, scale: 0.94 },
          {
            autoAlpha: 1,
            xPercent: 0,
            rotate: -3,
            scale: 1,
            duration: reduce ? 0.05 : 0.7,
            ease: "power3.out",
            onComplete: () => {
              if (!statusEl) return;
              gsap.fromTo(
                statusEl,
                { autoAlpha: 0, scale: 0.8 },
                { autoAlpha: 1, scale: 1, duration: 0.22, ease: "back.out(2)" },
              );
              if (laneRef.current) {
                gsap.fromTo(laneRef.current, { x: -3 }, { x: 0, duration: 0.12, repeat: 1, yoyo: true });
              }
            },
          },
        );
        return;
      }
      gsap.set(slipEl, { autoAlpha: 1, xPercent: 0, rotate: -3, scale: 1 });
      if (statusEl) gsap.set(statusEl, { autoAlpha: 1, scale: 1 });
    }, laneRef);
    return () => ctx.revert();
  }, [mode, mounted, slip?.id]);

  const heldNow = mode === "hold_10" || mode === "summary";
  const tx = heldNow ? CHAIN_FACTS.demoTxHeld : CHAIN_FACTS.demoTxReleased;

  return (
    <section className="mx-auto w-full max-w-[1480px]">
      <div className="mb-12">
        <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
          The desk
        </p>
        <h2 className="mt-4 font-display text-4xl font-black leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
          Send a payment.{" "}
          <span className="text-brand">Watch the gate decide.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-body">
          Run either side of the cap and see the policy resolve it.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <article className="flex min-w-0 flex-col rounded-[20px] border border-ink/5 bg-surface p-6 shadow-card lg:col-span-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
            1 · Send from XRPL
          </p>
          <h2 className="mt-3 font-display text-2xl font-black leading-tight text-ink">
            Send a payment
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-body">
            Pay from XRP. The contractor receives FXRP without a wallet or gas.
          </p>
          <p className="mt-5">
            <span className="inline-flex rounded-full bg-container px-2.5 py-1 text-[11px] font-medium text-ink/60">
              {shortenAddress(CHAIN_FACTS.senderXrpl, 4)}
            </span>
          </p>
          <div className="mt-auto flex flex-col gap-3 pt-6">
            <button
              type="button"
              disabled={busy}
              onClick={() => onSend("release")}
              className="group rounded-full bg-ink px-4 py-2.5 text-left transition-colors hover:bg-ink/90 disabled:opacity-50"
            >
              <span className="block text-[14px] font-bold text-surface">Send 2 FXRP</span>
              <span className="mt-0.5 block text-[11px] font-medium text-surface/70">
                Under the {cap} FXRP cap → releases
              </span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => onSend("hold")}
              className="group rounded-full border border-brand/30 bg-brand/5 px-4 py-2.5 text-left transition-colors hover:bg-brand/10 disabled:opacity-50"
            >
              <span className="block text-[14px] font-bold text-brand">Send 10 FXRP</span>
              <span className="mt-0.5 block text-[11px] font-medium text-brand/80">
                Over the cap → mint completes, funds held
              </span>
            </button>
          </div>
        </article>

        <article
          ref={laneRef}
          className="relative flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-[20px] border border-ink/5 bg-container p-6 shadow-card lg:col-span-6"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
                2 · Policy on Flare
              </p>
              <h2 className="mt-2 font-display text-2xl font-black leading-tight text-ink">
                {cap} FXRP per payment
              </h2>
            </div>
            <a
              className="inline-flex rounded-full bg-container px-2.5 py-1 text-[11px] font-medium text-ink/60 underline decoration-ink/20 underline-offset-2 transition-colors hover:text-brand"
              href={`${CHAIN_FACTS.explorerBaseUrl}/address/${CHAIN_FACTS.policyAddress}`}
              target="_blank"
              rel="noreferrer"
            >
              {shortenAddress(CHAIN_FACTS.policyAddress, 3)}
            </a>
          </div>

          <div className="pointer-events-none absolute inset-x-6 top-1/2 hidden h-px bg-ink/10 lg:block" />

          <div className="relative flex flex-1 items-center justify-center py-6">
            <div
              ref={slipRef}
              className="relative w-[min(84%,20rem)] rounded-[20px] border border-ink/5 bg-surface p-5 shadow-card-raised"
              style={{ opacity: 0 }}
            >
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-[0.1em] text-ink/50">
                <span>Payment slip</span>
                <span>{slip?.date ?? "14 Aug 2026"}</span>
              </div>
              <p className="mt-4 font-display text-4xl font-black tabular-nums leading-none text-ink sm:text-5xl">
                {slip?.amountDisplay ?? (heldNow ? "10 FXRP" : "2 FXRP")}
              </p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
                {heldNow ? `Over ${cap} FXRP cap` : `Within ${cap} FXRP cap`}
              </p>

              <div
                ref={statusRef}
                className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] shadow-card ${
                  heldNow ? "bg-brand/10 text-brand" : "bg-released/10 text-released"
                }`}
                style={{ opacity: 0 }}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${heldNow ? "bg-brand" : "bg-released"}`}
                  aria-hidden
                />
                {heldNow ? "Held" : "Released"}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ink/10 pt-3 text-[12px] text-ink/50">
            <span>
              {mode === "none"
                ? "Select a payment to run."
                : heldNow
                ? "Held ·"
                : "Released ·"}
            </span>
            {mode !== "none" && (
              <span className="flex items-center gap-2">
                <a
                  className="underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
                  href={`${CHAIN_FACTS.explorerBaseUrl}/tx/${tx.coston2TxHash}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Coston2 {shortenTx(tx.coston2TxHash, 3)}
                </a>
                <span>·</span>
                <a
                  className="underline decoration-ink/20 underline-offset-4 transition-colors hover:text-brand"
                  href={`${CHAIN_FACTS.xrplTestnetExplorer}/transactions/${tx.xrplTxHash}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  XRPL {shortenTx(tx.xrplTxHash, 3)}
                </a>
              </span>
            )}
          </div>
        </article>

        <div className="flex min-w-0 flex-col gap-5 lg:col-span-3">
          <article className="flex flex-1 flex-col justify-center rounded-[20px] border border-ink/5 bg-surface p-6 shadow-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
              3 · Cleared
            </p>
            <p className="mt-3 font-display text-4xl font-black tabular-nums leading-none text-ink lg:text-5xl">
              {cleared}
              <span className="ml-1 text-sm font-medium text-ink/40">FXRP</span>
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-body">
              Spendable on the contractor smart account.
            </p>
            <p className="mt-4">
              <span className="inline-flex rounded-full bg-container px-2.5 py-1 text-[11px] font-medium text-ink/60">
                {shortenAddress(CHAIN_FACTS.contractorSmartAccount, 4)}
              </span>
            </p>
          </article>
          <article className="flex flex-1 flex-col justify-center rounded-[20px] border border-ink/5 bg-surface p-6 shadow-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-brand">
              4 · Held
            </p>
            <p className="mt-3 font-display text-4xl font-black tabular-nums leading-none text-brand lg:text-5xl">
              {held.toFixed(0)}
              <span className="ml-1 text-sm font-medium text-brand/70">FXRP</span>
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-brand/80">
              Over-cap amount held in the policy. The mint did not revert.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
