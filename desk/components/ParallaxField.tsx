"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ParallaxField() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((layer) => {
        const d = Number(layer.dataset.depth || 0);
        gsap.to(layer, {
          x: x * d * 28,
          y: y * d * 18,
          duration: 0.9,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    };
    el.addEventListener("mousemove", onMove);

    const scrollTweens = layers.map((layer) => {
      const d = Number(layer.dataset.depth || 0);
      return gsap.to(layer, {
        y: d * 40,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
    });

    return () => {
      el.removeEventListener("mousemove", onMove);
      scrollTweens.forEach((t) => t.kill());
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, []);

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        data-depth="0.15"
        className="absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-container/80 blur-3xl"
      />
      <div
        data-depth="0.35"
        className="absolute -right-16 top-10 h-[22rem] w-[22rem] rounded-full bg-brand/10 blur-3xl"
      />
      <div
        data-depth="0.55"
        className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-ink/[0.04] blur-3xl"
      />
      <div
        data-depth="0.8"
        className="absolute inset-x-0 top-24 mx-auto h-px w-[70%] bg-gradient-to-r from-transparent via-ink/10 to-transparent"
      />
    </div>
  );
}
