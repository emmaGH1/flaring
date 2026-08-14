"use client";

const steps = [
  {
    n: "01",
    title: "Rolling 24-hour cap",
    body: "Today the cap is per payment. Soon it is per studio per day.",
  },
  {
    n: "02",
    title: "Owner release in the UI",
    body: "A held payment can be reviewed and approved from the desk, no console required.",
  },
  {
    n: "03",
    title: "Xaman helper for contractors",
    body: "A one-tap hand-off so contractors can pull their FXRP into a wallet they recognize.",
  },
];

export function Audience() {
  return (
    <div className="mx-auto w-full max-w-[1480px]" data-reveal>
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
            Who it is for
          </p>
          <h2 className="mt-4 font-display text-4xl font-black leading-[0.95] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
            A small studio.
            <br />
            A handful of contractors.
            <br />
            <span className="text-brand">A real cap.</span>
          </h2>

          <blockquote className="mt-10 border-l-2 border-brand pl-6 font-sans text-2xl font-black italic leading-snug text-ink sm:text-3xl">
            “The contractor does not create a wallet, buy gas, or save a seed
            phrase. The studio sets one rule. The cap becomes a hold.”
          </blockquote>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[20px] border border-ink/5 bg-surface p-6 shadow-card">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
                Contractor receives
              </p>
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-body">
                <li>FXRP, spendable, on their Flare smart account</li>
                <li>A wallet created automatically</li>
                <li>Receipts they can show a bank</li>
              </ul>
            </div>
            <div className="rounded-[20px] border border-brand/10 bg-brand/5 p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-brand">
                Contractor avoids
              </p>
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-body">
                <li>Browser wallets and extensions</li>
                <li>Gas tokens, bridges, or seed phrases</li>
                <li>A new wallet per new contractor</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[20px] border border-ink/5 bg-surface p-6 shadow-card">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink/50">
              What is next
            </p>
            <ol className="mt-5 divide-y divide-ink/10">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="text-[11px] font-bold text-ink/40">{s.n}</span>
                  <div>
                    <p className="text-base font-black text-ink">{s.title}</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-body">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-ink/10 pt-4 text-[12px] leading-relaxed text-ink/50">
              Held balances are public on Coston2 by design.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
