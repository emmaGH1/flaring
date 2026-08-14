"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const beats = [
  {
    n: "01",
    title: "Send XRP",
    body: "From the wallet you already use. The contractor never touches a wallet, gas, or a seed phrase.",
  },
  {
    n: "02",
    title: "XRP becomes FXRP",
    body: "The payment lands on Coston2 as FXRP. The policy checks one rule: the per-payment cap.",
  },
  {
    n: "03",
    title: "Paid, or held",
    body: "Within the cap, the contractor is paid. Anything over stays held — visible and releasable on-chain.",
  },
];

export function Story() {
  const pathRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".story-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: reduce ? 0 : 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reduce ? 0.01 : 0.9,
            ease: "power3.out",
            delay: i * 0.05,
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
      if (pathRef.current && !reduce) {
        gsap.fromTo(
          pathRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: pathRef.current,
              start: "top 75%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          },
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="mx-auto w-full max-w-[1480px]">
      <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
            The path of a payment
          </p>
          <h2 className="mt-4 font-display text-4xl font-black leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
            How a payment clears.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-body">
            One XRP payment. Three steps. Fully on-chain.
          </p>
        </div>

        <div className="relative lg:col-span-7">
          <div
            ref={pathRef}
            className="absolute left-[18px] top-3 bottom-3 hidden w-px bg-gradient-to-b from-ink/20 via-ink/10 to-brand/30 sm:block"
          />
          <ol className="space-y-6">
            {beats.map((b) => (
              <li
                key={b.n}
                className="story-card relative rounded-[20px] border border-ink/5 bg-surface p-6 pl-14 shadow-card sm:pl-16"
                style={{ opacity: 0 }}
              >
                <span className="absolute left-3 top-6 hidden h-8 w-8 items-center justify-center rounded-full border border-ink/10 bg-container text-[11px] font-bold text-ink sm:inline-flex">
                  {b.n}
                </span>
                <h3 className="text-xl font-black leading-tight text-ink sm:text-2xl">
                  {b.title}
                </h3>
                <p className="mt-3 max-w-md text-[14px] leading-relaxed text-body">
                  {b.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
