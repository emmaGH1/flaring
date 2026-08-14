import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: "variable",
  style: ["normal"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: "variable",
  style: ["normal", "italic"],
});

// ponytail: removed `dynamic = "force-dynamic"` from the layout — it bails out
// every page to dynamic, which `output: "export"` cannot render for GitHub Pages.

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "flaring — FXRP Clearing Desk",
  description:
    "Pay contractors in FXRP straight from an XRP wallet. Every payment is capped — anything over holds on-chain, never reverts.",
  keywords: [
    "Flare Network",
    "Smart Accounts",
    "XRPL",
    "FXRP",
    "Coston2",
    "policy",
    "Clearing Desk",
    "Payroll",
  ],
  authors: [{ name: "Northline Studio" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-page text-ink antialiased selection:bg-ink selection:text-surface"
      >
        {children}
      </body>
    </html>
  );
}
