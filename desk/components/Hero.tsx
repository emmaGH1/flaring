"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Asterisk, ArrowRight } from "lucide-react";
import { ChainStats } from "@/lib/types";

interface HeroProps {
  stats: ChainStats;
  mounted: boolean;
}

export function Hero({ stats, mounted }: HeroProps) {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const gateRef = useRef<HTMLDivElement>(null);
  const slipsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mounted) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (headlineRef.current && !reduce) {
        const words = headlineRef.current.querySelectorAll<HTMLElement>("[data-word]");
        gsap.set(words, { autoAlpha: 0, yPercent: 80 });
        gsap.to(words, {
          autoAlpha: 1,
          yPercent: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          delay: 0.15,
        });
      }

      if (gateRef.current) {
        const tick = gateRef.current.querySelector<HTMLElement>("[data-tick]");
        if (tick) {
          gsap.fromTo(
            tick,
            { autoAlpha: 0, scaleY: 0 },
            { autoAlpha: 1, scaleY: 1, duration: 0.7, ease: "power3.out", delay: 1.0 },
          );
        }
      }

      if (slipsRef.current) {
        const slips = slipsRef.current.querySelectorAll<HTMLElement>("[data-slip]");
        gsap.set(slips, { autoAlpha: 0, y: 24 });
        gsap.to(slips, {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.18,
          delay: 1.2,
        });
      }
    });
    return () => ctx.revert();
  }, [mounted]);

  return (
    <div className="relative w-full">
      {/* Mobile sphere — small, behind the headline, contained inside the rounded shell. */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-[-2rem] z-0 h-[160px] w-[160px] opacity-80 lg:hidden"
      >
        <div className="motion-safe:animate-floatY drop-shadow-[0_16px_40px_rgba(224,27,68,0.18)]">
          <div className="sphere-mask">
            <Image
              src="/sphere.png"
              alt=""
              width={300}
              height={294}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1480px] lg:z-auto">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: headline, body, CTAs */}
          <div className="lg:col-span-7">
            <span className="mb-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
              <Asterisk className="h-3.5 w-3.5 text-brand" aria-hidden />
              A clearing desk for FXRP
            </span>

            <h1
              ref={headlineRef}
              className="font-display text-[clamp(2.25rem,8vw,6rem)] font-black uppercase leading-[0.92] tracking-[-0.03em] text-ink"
            >
              <span className="block overflow-hidden">
                <span data-word className="inline-block whitespace-nowrap">
                  Pay in FXRP.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-word className="inline-block whitespace-nowrap">
                  Over the cap,
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-word className="inline-block whitespace-nowrap text-brand">
                  it holds.
                </span>
              </span>
            </h1>

            <p className="mt-8 max-w-[420px] text-[15px] leading-relaxed text-body">
              Pay contractors in FXRP straight from an XRP wallet. Every payment is
              capped — anything over holds on-chain, never reverts.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#desk"
                className="rounded-full bg-ink px-6 py-3 text-[12px] font-bold uppercase tracking-[0.05em] text-surface transition-colors hover:bg-ink/90"
              >
                Run the desk
              </a>
              <a
                href="#story"
                className="group inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.05em] text-ink"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-ink transition-colors group-hover:bg-ink group-hover:text-surface">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                See how it works
              </a>
            </div>
          </div>

          {/* Right: desktop sphere + gate card */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden
              className="pointer-events-none relative z-0 mx-auto hidden w-[88%] lg:block"
            >
              <div className="motion-safe:animate-floatY drop-shadow-[0_24px_70px_rgba(224,27,68,0.20)]">
                <div className="sphere-mask">
                  <Image
                    src="/sphere.png"
                    alt=""
                    width={1267}
                    height={1241}
                    priority
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </div>

            <div
              ref={gateRef}
              className="relative rounded-[20px] border border-surface/30 bg-surface/55 p-6 shadow-glass backdrop-blur-xl lg:mt-6"
            >
              <div className="mb-4 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.12em] text-ink/50">
                <span>The gate</span>
                <span className="text-ink">{stats.maxPerPayment.toFixed(0)} FXRP / payment</span>
              </div>

              <div className="relative h-12">
                <div className="absolute inset-x-0 top-1/2 h-px bg-ink/10" />
                <div
                  data-tick
                  className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-ink/10 bg-surface text-center shadow-card"
                  style={{ transformOrigin: "center" }}
                >
                  <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-ink/50">
                    Cap
                  </span>
                  <span className="text-base font-black leading-none text-ink">
                    {stats.maxPerPayment.toFixed(0)}
                  </span>
                </div>
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink/40">
                  0
                </span>
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase tracking-[0.1em] text-ink/40">
                  ∞
                </span>
              </div>

              <p className="mt-4 text-[12px] leading-relaxed text-body">
                Under the cap: paid. Over the cap: held. Never a stuck mint.
              </p>
            </div>
          </div>
        </div>

        <div ref={slipsRef} className="mt-20 grid gap-5 sm:grid-cols-2">
          <div
            data-slip
            className="rounded-[20px] border border-ink/5 bg-surface p-6 shadow-card"
            style={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink/50">
                14 Aug 2026 · Under cap
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-released/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-released">
                <span className="h-1.5 w-1.5 rounded-full bg-released" aria-hidden />
                Released
              </span>
            </div>
            <p className="mt-4 font-display text-4xl font-black tabular-nums leading-none text-ink">
              2<span className="ml-2 text-base font-medium text-ink/40">FXRP</span>
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-body">
              Payment crosses the gate. Contractor receives 2 FXRP.
            </p>
          </div>

          <div
            data-slip
            className="rounded-[20px] border border-ink/5 bg-surface p-6 shadow-card"
            style={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-ink/50">
                14 Aug 2026 · Over cap
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
                Held
              </span>
            </div>
            <p className="mt-4 font-display text-4xl font-black tabular-nums leading-none text-ink">
              10<span className="ml-2 text-base font-medium text-ink/40">FXRP</span>
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-body">
              5 FXRP paid to contractor, 5 FXRP held in the policy. Mint still done.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
