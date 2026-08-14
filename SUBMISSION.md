# DoraHacks paste pack — submit now

Form: https://dorahacks.io/hackathon/flaresummersignal/detail → Submit BUIDL  
**Selected bounty:** Interoperable Asset Products **only** (not Confidential Compute)

If the countdown has hit zero, submit anyway if the form is still open.

---

**Project name**  
flaring

**Selected bounty or bounties**  
Bounty 1 — Interoperable Asset Products

**Short product description**  
A small studio pays contractors in FXRP from an XRP wallet. A 5 FXRP per-payment cap on Flare either releases the funds to the contractor’s auto-created Smart Account or holds the extra on-chain. The contractor never needs a seed phrase, gas token, or a separate wallet.

**Target user**  
A small agency or studio paying contractors in FXRP (demo: Northline Studio).

**Demo link, video, or working app**  
- Repo: https://github.com/emmaGH1/flaring  
- Demo page (run locally: `cd desk && pnpm install && pnpm dev` → http://localhost:3000/?demo=1)  
- Demo script: `DEMO-SCRIPT.md` at the repo root (read-aloud, 30s / 90s / 2:30 versions)

Live Coston2 proof (paste these in the demo field if you only get one line):
- Policy contract: https://coston2-explorer.flare.network/address/0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e
- Released (2 FXRP): https://coston2-explorer.flare.network/tx/0x876d31fe1fb6beb0dbf6fb3825643f8968eb9a6677d9990177e861feb87ac0d6
- Held (10 FXRP): https://coston2-explorer.flare.network/tx/0xd40f388e743d95c91846f909817fd3cc427815d0bab73f07d2403bc02054b26b

**GitHub repo**  
https://github.com/emmaGH1/flaring

**How the project uses Flare**  
An XRPL Payment to the FAssets Core Vault carries a Smart Account `0xFE` custom instruction. FDC attests the payment. `AssetManagerFXRP.executeDirectMintingWithData` mints FXRP into a Personal Account and runs `executeUserOp`: approve + `PolicyPayout.dispatch`. Under the cap, FXRP goes to the contractor Smart Account. Over the cap, FXRP is held in the policy contract (`PayoutHeld`) so the mint does not revert.

**What was newly built this program**  
`flare-viem-starter` is the starting point (not our work). New: `PolicyPayout` hold-or-release contract on Coston2, the XRPL `0xFE` payout script (`src/payout.ts`), live deployment and two real payments via the FAssets direct-mint + Smart Account path (2 FXRP released, 10 FXRP held), and the `desk/` product demo page (`/?demo=1`).

**Smart contract addresses (Coston2)**  
- PolicyPayout: `0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e` — https://coston2-explorer.flare.network/address/0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e
- Released tx (2 FXRP, under cap): `0x876d31fe1fb6beb0dbf6fb3825643f8968eb9a6677d9990177e861feb87ac0d6`
- Held tx (10 FXRP, over cap): `0xd40f388e743d95c91846f909817fd3cc427815d0bab73f07d2403bc02054b26b`

**Short roadmap**  
Rolling 24h cap; owner UI to release held funds and adjust the cap; Xaman-native memo helper; optional TEE-side private limit (Flare Confidential Compute) once the public policy is in use.

**Deployed on**  
Coston2

**Who is your client**  
Northline Studio (small agency paying contractors in FXRP).
