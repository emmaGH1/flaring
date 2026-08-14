"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Masthead } from "@/components/Masthead";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Workspace } from "@/components/Workspace";
import { Proof } from "@/components/Proof";
import { Audience } from "@/components/Audience";
import { DeskFooter } from "@/components/DeskFooter";
import { CHAIN_FACTS } from "@/lib/chain";
import { CANNED_EVENTS, DEMO_SLIP_HELD, DEMO_SLIP_RELEASE } from "@/lib/demo";
import { ChainStats, PaymentEvent, SlipData } from "@/lib/types";

gsap.registerPlugin(ScrollTrigger);

interface ApiResponse {
  success: boolean;
  source?: string;
  stats?: {
    maxPerPayment?: number;
    heldBalance?: number;
    lastUpdated?: string;
  };
  events?: PaymentEvent[];
}

type Mode = "none" | "release_2" | "hold_10" | "summary";

export function DeskApp() {
  // ponytail: read `?demo=1` from window instead of useSearchParams. The Next.js
  // hook forces a dynamic bailout, which `output: "export"` can't render.
  const [demo, setDemo] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setDemo(new URLSearchParams(window.location.search).get("demo") === "1");
    setReady(true);
  }, []);

  const [stats, setStats] = useState<ChainStats>({
    maxPerPayment: 5,
    heldBalance: 18,
    policyAddress: CHAIN_FACTS.policyAddress,
    fxrpAddress: CHAIN_FACTS.fxrpAddress,
    senderSmartAccount: CHAIN_FACTS.senderSmartAccount,
    contractorSmartAccount: CHAIN_FACTS.contractorSmartAccount,
    senderXrpl: CHAIN_FACTS.senderXrpl,
    contractorXrpl: CHAIN_FACTS.contractorXrpl,
    lastUpdated: "Coston2",
  });
  const [events, setEvents] = useState<PaymentEvent[]>(CANNED_EVENTS);
  const [source, setSource] = useState("fallback");
  const [syncing, setSyncing] = useState(false);
  const [mode, setMode] = useState<Mode>("none");
  const [slip, setSlip] = useState<SlipData | null>(null);
  const [cleared, setCleared] = useState(4);
  const [busy, setBusy] = useState(false);

  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReady(true);
  }, []);

  const fetchLive = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/events", { cache: "no-store" });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as ApiResponse;
      if (data.stats) {
        setStats((prev) => ({
          ...prev,
          maxPerPayment: data.stats?.maxPerPayment ?? prev.maxPerPayment,
          heldBalance: data.stats?.heldBalance ?? prev.heldBalance,
          lastUpdated: data.stats?.lastUpdated ?? prev.lastUpdated,
        }));
      }
      if (data.events?.length) setEvents(data.events);
      if (data.source) setSource(data.source);
    } catch {
      setSource("fallback");
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    void fetchLive();
    const id = setInterval(() => void fetchLive(), 15000);
    return () => clearInterval(id);
  }, [fetchLive]);

  const run = useCallback((kind: "release" | "hold") => {
    setBusy(true);
    if (kind === "release") {
      setSlip(DEMO_SLIP_RELEASE);
      setMode("release_2");
      window.setTimeout(() => {
        setCleared(4);
        setBusy(false);
      }, 950);
      return;
    }
    setSlip(DEMO_SLIP_HELD);
    setMode("hold_10");
    window.setTimeout(() => {
      setMode("summary");
      setBusy(false);
    }, 1200);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (!demo) {
      setSlip(DEMO_SLIP_HELD);
      setMode("summary");
      setCleared(4);
      return;
    }
    setCleared(2);
    setMode("none");
    setSlip(null);
    const timers = [
      window.setTimeout(() => run("release"), 900),
      window.setTimeout(() => run("hold"), 7000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [ready, demo, run]);

  useEffect(() => {
    if (!ready || !root.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const sections = root.current!.querySelectorAll<HTMLElement>("[data-reveal]");
      sections.forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: reduce ? 0 : 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: reduce ? 0.01 : 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <div className="min-h-screen bg-page m-3 sm:m-6 lg:m-10">
      <main
        ref={root}
        className="relative min-h-[calc(100dvh-24px)] sm:min-h-[calc(100dvh-48px)] lg:min-h-[calc(100dvh-80px)] overflow-x-hidden rounded-[24px] sm:rounded-[28px] bg-container shadow-shell"
      >
        <span id="top" />
        <Masthead />

        <section
          id="hero"
          className="relative flex min-h-[88vh] items-center px-5 pt-20 pb-12 sm:px-8 lg:px-10"
        >
          <Hero stats={stats} mounted={ready} />
        </section>

        <section
          id="story"
          className="relative px-5 py-20 sm:px-8 sm:py-20 lg:px-10 lg:py-28"
        >
          <Story />
        </section>

        <section
          id="desk"
          className="relative px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
          <Workspace
            mode={mode}
            slip={slip}
            cap={stats.maxPerPayment}
            cleared={cleared}
            held={stats.heldBalance}
            mounted={ready}
            busy={busy}
            onSend={run}
          />
        </section>

        <section
          id="proof"
          className="relative px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
          <Proof events={events} isRefreshing={syncing} source={source} onRefresh={() => void fetchLive()} />
        </section>

        <section
          id="next"
          className="relative px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
        >
          <Audience />
        </section>

        <DeskFooter />
      </main>
    </div>
  );
}

export function DeskFallback() {
  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-page text-ink">
      flaring
    </main>
  );
}

export function DeskPage() {
  return (
    <Suspense fallback={<DeskFallback />}>
      <DeskApp />
    </Suspense>
  );
}
