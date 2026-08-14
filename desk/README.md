# flaring — FXRP Clearing Desk

> **Pay contractors in FXRP. Over the cap, it stops.**  
> An XRPL payment. A Flare policy. Released or held — never a stuck mint.

Built for **Flare Summer Signal (Bounty 1)** on **Flare Coston2 (Chain ID 114)**.

---

## Vercel Deployment Settings

When deploying to Vercel:

| Setting | Value |
|---|---|
| **Framework Preset** | `Next.js` |
| **Root Directory** | `desk` |
| **Build Command** | `next build` (default) |
| **Output Directory** | `.next` (default) |
| **Install Command** | `npm install` or `pnpm install` |

---

## 90-Second Product Video Recording

To record the 90-second product demo video:

1. Open `https://<vercel-deployment-url>/?demo=1` or `http://localhost:3000/?demo=1` at **1440×900**.
2. After 800ms, the automated storyboard will play the two real transactions:
   - **0:00 – 0:08**: Studio overview & 5 FXRP spend cap rule.
   - **0:08 – 0:28**: **2 FXRP Released** — payment slip crosses desk and lands cleanly in the contractor ledger.
   - **0:28 – 0:58**: **10 FXRP Held** — payment slip freezes mid-desk and receives the cadmium red **HELD** stamp. Held policy balance increases.
   - **0:58 – 1:20**: Live Coston2 Smart Account event logs and XRPL transaction explorer verifications.
   - **1:20 – 1:30**: Final focus on the stamped held slip and non-reverting policy escrow.

---

## Live Contracts & Facts

- **Policy Payout Contract**: `0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e`
- **FXRP Token**: `0x0b6A3645c240605887a5532109323A3E12273dc7`
- **Sender Smart Account**: `0xb21BE347eb2036aD906a7352fA133b2FB73e6668` (XRPL: `rQfgrCGgVu6wzQDMgbu2EAmXHsn2yuPe4o`)
- **Contractor Smart Account**: `0xF6a1e2949e05FEbD266108Bf470826a32d6cb3C6` (XRPL: `ruEjDaqkdbyVBiLHVutk4mUUksvtc97nt`)

### Real Transactions
- **2 FXRP Release**: XRPL `648C997C4FCE24A38C14300ECA07705E284CC66C7E208A6F87DF78D57D675164` / Coston2 `0x876d31fe1fb6beb0dbf6fb3825643f8968eb9a6677d9990177e861feb87ac0d6`
- **10 FXRP Held**: XRPL `2DB26BE477F550094E346A4E46318A7D8A4364E112EBCDD88E8FAB7C3BC160FA` / Coston2 `0xd40f388e743d95c91846f909817fd3cc427815d0bab73f07d2403bc02054b26b`

---

## Local Development

```bash
cd desk
npm install
npm run dev
```

Navigate to `http://localhost:3000` (or `http://localhost:3000/?demo=1`).
