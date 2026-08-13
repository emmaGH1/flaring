# flaring — Flare Summer Signal Build Spec
*(placeholder name — swap everywhere once you decide; search for `flaring` to rename)*

**This document is the source of truth for an AI coding agent (Grok 4.6) building this project.** It should be loaded into the agent's context before any code is written. Where information is uncertain or time-sensitive, it is explicitly flagged — verify those items live rather than trusting this doc blindly.

Compiled: August 13, 2026, ~18 hours before submission close.

---

## 0. North Star

Build a non-custodial policy layer for XRP holders: an XRPL user sends a payment, Flare Smart Accounts turns it into an on-chain action, and a simple spending-limit policy gates whether that action executes. Ship this as a real, demoable product on Coston2 — not a private vault, not a trading bot (the field is saturated with both).

**Committed scope (Phase 1):** Smart Accounts + FXRP, spending-limit-gated batch payout. No gated infrastructure required. This is what gets submitted no matter what.

**Stretch scope (Phase 2):** Move the policy check into a Flare Compute Extension (FCC/TEE) so the limit itself is enforced inside a TEE rather than in a public Solidity `require()`. Only attempt this if Phase 1 is done early and FCC credentials/access come through in time. This is what turns a solid submission into a "Confidential Compute" story.

Do not let Phase 2 delay or endanger Phase 1. Phase 1 alone is a complete, submittable product.

---

## 1. Hackathon Facts

| Fact | Value | Confidence |
|---|---|---|
| Platform | DoraHacks — https://dorahacks.io/hackathon/flaresummersignal/detail | Confirmed |
| Submission deadline | August 14, 2026, 19:59 (timezone as listed on the platform) | **Timezone unconfirmed — check the countdown timer on the submission page directly before treating this as a hard deadline in your local time** |
| Prize pool | $12,000 total: Interoperable Asset Products ($4k/$2k), Confidential Compute Apps ($4k/$2k) | Confirmed |
| Registered hackers | 459+ | Confirmed as of Aug 13 |
| Judging window | Aug 15–21, winners announced Aug 24 | From earlier context, not independently re-verified this session |
| Can I submit to multiple tracks? | Submission form asks for "selected bounty or bounties" (plural) | Wording suggests multi-track is possible, but **confirm on the actual submission form**, don't assume |

---

## 2. Submission Requirements (map every deliverable to these — judges score against this list)

Per the official hackathon page, each submission should include:

- Project name
- Selected bounty or bounties
- Short product description
- Target user
- Demo link, video, or working app link
- GitHub repo or technical materials
- Explanation of how the project uses Flare
- **Explanation of what was newly built, ported, integrated, or improved during the program** — this matters more than usual for a last-day entry; be explicit and honest
- Smart contract addresses / deployment details, if applicable
- Short roadmap or next steps

Not strictly required but explicitly used in judging: whether deployed on Coston2/Songbird/Mainnet, evidence of user acquisition/testing/feedback, any traction signals, "who is your client."

If bringing any prior code/ideas (you aren't, per this build, but noting for the agent): the org explicitly wants existing-vs-new work separated clearly. Since this build starts from official scaffolds, the honest framing is: **scaffold = starting point (not your work), everything past Hello World = new work built tonight.** Say this plainly in the README rather than letting it be ambiguous.

---

## 3. Product Spec (Phase 1 — committed)

**One-liner:** An XRPL user sends one payment; a spending-limit policy on Flare decides whether it executes, and the recipient gets FXRP — no seed phrase, no gas token, no separate wallet setup.

**Target client (pick one and commit — this goes in the submission "target user" field):**
- A freelancer/agency paying contractors in FXRP with a daily/per-payment cap
- A small DAO or team treasury doing recurring payouts with a spend limit
- (Do not build for multiple personas — pick one, name a plausible real example in the demo)

**Core flow:**
1. Sender (XRPL wallet, e.g. Xaman) sends a `Payment` transaction with an encoded instruction/memo to mint or move FXRP to a recipient's Flare Smart Account.
2. A policy contract checks the payment against a configured limit (e.g., "max 500 FXRP per payment," "max 2,000 FXRP per rolling 24h") before allowing the transfer to complete.
3. If within policy: funds move automatically to the recipient's personal account. If outside policy: it's held/rejected and logged on-chain, visible in a minimal dashboard.
4. Recipient's Smart Account (auto-created, no separate signup) now holds spendable FXRP.

**Explicitly out of scope for tonight** (put these in the roadmap section of the README instead of building them):
- Multi-party/multisig approval
- FTSO-price-based conditional limits
- Auditor/view-key mode
- Any UI beyond a functional single-page flow

---

## 4. Architecture

### Phase 1 (commit to this)

- **Chain:** Flare Coston2 testnet
- **Asset:** FXRP (ERC-20, get instantly from the Coston2 faucet — no minting flow needed for testing)
- **Account layer:** Flare Smart Accounts — XRPL payment → Flare action, no FLR needed by the end user
- **Policy enforcement:** a Solidity contract sitting between the Smart Account dispatch and the FXRP transfer, checking amount against a stored limit (owner-configurable). This is a plain on-chain `require()` check in Phase 1 — not yet inside a TEE.
- **Toolkit:** TypeScript + Viem, using the `flare-viem-starter` repo as the base (see §7) rather than writing the XRPL-watching/dispatch logic from scratch.

### Phase 2 (stretch — only if Phase 1 ships early)

Move the limit-check logic into a Flare Compute Extension so the check itself runs inside a TEE rather than in public Solidity. This is the differentiator that makes the "Confidential Compute" story real rather than aspirational. Full FCC reference is in §6 — do not attempt this without reading that section first, it has hackathon-specific gotchas that will otherwise burn hours.

---

## 5. Network & Environment Reference

| Item | Value |
|---|---|
| Coston2 RPC | `https://coston2-api.flare.network/ext/C/rpc` |
| Coston2 Chain ID | `114` |
| Coston2 Explorer | https://coston2-explorer.flare.network |
| Coston2 Faucet (C2FLR, FXRP, USDT0) | https://faucet.flare.network/coston2 |
| Flare Mainnet RPC (reference only, not used tonight) | `flare-api.flare.network/ext/C/rpc`, Chain ID `14` |
| Flare Systems Explorer (smart account activity, verifiable) | https://flare-systems-explorer.flare.network/smart-accounts |
| Firelight vault (Coston2, reference, not required) | `0xC90D6847747b85d1fa2E07859869fb9fB72c0361` |
| Upshift vault (Coston2, reference, not required) | `0x24c1a47cD5e8473b64EAB2a94515a196E10C7C81` |

Deployed Flare system contract addresses for Coston2 are also available via the `FlareContractRegistry` contract pattern — see https://dev.flare.network/network/guides/flare-contracts-registry — prefer reading addresses from there or from the starter kit's config over hardcoding, since some addresses (see FCC note below) have changed mid-hackathon.

---

## 6. FCC / TEE Reference (Phase 2 only — read fully before touching this)

This section is compiled directly from hackathon-support channel messages received today (Aug 13), which post-date and partially override the public dev docs. **Treat this as more current than the public getting-started guide where they conflict.**

### 6.1 Live deployment (redeployed mid-hackathon)

- **Live `FlareTeeManager` (Coston2):** `0x1a9C4A0f9D76c0b1D91d22E24E573a9b377618aE`
- **Old, dead since July 22:** `0x004224fa…5d41F` — if you get `FunctionNotFound`, `only reward offers manager`, or `register()` reverts, you are almost certainly pointed at this dead address via a stale scaffold clone or cached config.
- Fix: pull the latest `main` of the scaffold (and `fce-sign` / `fce-weather-insurance` if used as reference). `tee-node` and `tee-proxy` need `develop` branch, `tee-node` ≥ v0.0.22 — older versions get every data-provider vote rejected, leaving your queue empty with no error.
- If your own extension is based on an older clone, rebase onto latest `main` before doing anything else.

### 6.2 Registration gotchas

- The redeploy may have wiped prior registrations. Run `pre-build` fresh for a new `EXTENSION_ID`, then `post-build`.
- Use `register-tee -command rRap` (capital `R` = fresh challenge) — lowercase will reuse a stale challenge.
- **Do not register a `trycloudflare.com` quick tunnel or default ngrok URL.** The URL is stored on-chain; data providers push to whatever URL is registered, and quick-tunnel hostnames change on restart, silently breaking delivery. Use a **named cloudflared tunnel or a reserved ngrok domain**. If your tunnel URL ever changes, update `EXT_PROXY_URL` and re-run `post-build` immediately.
- A restart wipes your TEE identity (key is not persisted, even in simulated mode). Recovery path: restart → new identity → re-register → wait for PRODUCTION status → pause the old identity. There is no "restore old teeId" flow — don't waste time looking for one.
- Don't register multiple machines on the same URL. The registry allows it but stale machines under the same extension cause apparently-random delivery failures since dispatch randomly selects one registered machine.

### 6.3 Self-diagnosis (30 seconds, do this before assuming providers/infra are broken)

```bash
cast call 0x1a9C4A0f9D76c0b1D91d22E24E573a9b377618aE \
  "getTeeMachine(address)((address,address,string))" <teeId>
# → confirms the URL currently registered on-chain for your teeId

cast call 0x1a9C4A0f9D76c0b1D91d22E24E573a9b377618aE \
  "getTeeMachineStatus(address)(uint8)" <teeId>
# → 1 = INITIALIZED, 2 = PRODUCTION (must be 2 before instructions will route to you)
```

### 6.4 Ports — unresolved discrepancy, verify before relying on either

- Public dev-docs getting-started guide: tunnel targets local port **6674**.
- Today's hackathon support note: providers POST cosigned instructions to your proxy at `/instruction` on port **6664**.
- **Do not trust either number blindly** — check the scaffold's actual `docker-compose.yml` / `.env.example` at clone time, since the docs are described by organizers as "still catching up to the redeploy."

### 6.5 Indexer DB credentials

Provided via hackathon support channel today:

```
username = "hackathon_user_58"
password = "sGKvCAM6gCU2IvsbEv6JDHRO"
```

Other connection values (host/port/database name) are in the DevHub FCC getting-started guide's example TOML files.

⚠️ **Security note:** these are shared hackathon-wide credentials for a read-only indexer. Your submission requires a **public** GitHub repo — make absolutely sure this username/password (and your `DEPLOYMENT_PRIVATE_KEY`) live only in a git-ignored `.env` file, never committed. Double-check `git log` and `git diff` before your final push. Also worth independently confirming these credentials against the actual pinned support-channel message yourself before use, since this was relayed secondhand.

### 6.6 Fast facts

- `SIMULATED_TEE=true` is explicitly supported and fine for judging on Coston2 — GCP Confidential Space hardware is not required.
- `opType` strings beginning with `F_` are reserved for Flare system operations — don't use that prefix. `DEPOSIT` / `WITHDRAW` / `TRANSFER` etc. are fine.
- A working simulated TEE reaches `PRODUCTION` status in seconds on the current (redeployed) stack — if yours is stuck at `INITIALIZED`, the problem is almost always client-side (stale address, stale tunnel URL, or old dependency versions), not the network.
- Coston2 FTDC proxy endpoints: primary `https://tee-proxy-coston2-1.flare.rocks`, fallback `https://tee-proxy-coston2-2.flare.rocks`. A 404 from these doesn't necessarily mean they're down — for a recent action it usually means the instruction hasn't reached that proxy yet.
- To check indexer health directly: `GET :6661/ready` — `200` means the indexer is current and you're just waiting on the next signing policy; `503` with `c-chain indexer delay...` means the indexer itself is behind.

### 6.7 Decision checkpoint

Message Flare support (X or the technical-support channel) **right now**, in parallel with starting Phase 1, describing what you're building. Set a hard checkpoint at hour 4 of your build: if Phase 1's core flow isn't already working by then, or FCC access/credentials haven't materialized, drop Phase 2 entirely and put the TEE-based policy enforcement in the roadmap section instead. Do not let this become a second full build competing for the same hours as Phase 1.

---

## 7. Repos & Docs for the Agent to Ingest

Give the coding agent direct access to these rather than relying on training-data memory of Flare's APIs — the stack has changed recently (see §6.1):

- **Smart Accounts + FXRP starter (Phase 1 base):** https://github.com/flare-foundation/flare-viem-starter — runnable TypeScript/Viem scripts for state lookup, custom instructions, cross-chain mint/redeem. Start from the "State Lookup" script, then adapt "Custom Instruction" for the payout flow.
- **FCC extension scaffold (Phase 2 only):** https://github.com/flare-foundation/fce-extension-scaffold
- **Full Flare docs, machine-readable:** https://dev.flare.network/llms.txt (index) — any individual page is available as clean markdown by appending `.md`, e.g. https://dev.flare.network/fcc/overview.md
- **Flare AI Skills** (structured domain knowledge for Cursor/Claude Code/other skills.sh-compatible agents — covers FTSO, FAssets, FDC, Smart Accounts; no FCC skill exists yet, consistent with FCC being newest/least mature): https://github.com/flare-foundation/flare-ai-skills — installable via `npx skills add https://github.com/flare-foundation/flare-ai-skills`. If your harness supports skills.sh, install `flare-smart-accounts` and `flare-fassets` before starting.
- **Flare Developer Hub MCP Server** (if your harness supports MCP, this connects it directly to live Flare docs/data): https://dev.flare.network/network/guides/flare-developer-hub-mcp-server
- **Hardhat/Foundry starter kit** (general contract deploy tooling): https://dev.flare.network/network/guides/hardhat-foundry-starter-kit

Note: you said you're building with Grok 4.6 as the coding agent — I don't have current, verified specifics on its tool-calling/browsing setup in your harness, so I can't tell you exactly how it will ingest these links. If your harness can fetch URLs directly, point it at the `.md` versions above. If not, you'll need to paste relevant doc sections into its context manually — budget a few minutes for that in Phase 1's first hour.

---

## 8. Security & Hygiene Checklist

- [ ] `.env` is in `.gitignore` before the first commit, not after
- [ ] `DEPLOYMENT_PRIVATE_KEY` is a **fresh testnet-only key**, never one holding real funds
- [ ] Indexer DB credentials (§6.5) never appear in committed files, README, or demo video/screen recording
- [ ] Run `git log -p` or a secrets scanner before your final push to the public repo
- [ ] Demo video does not show any private key or `.env` contents on screen

---

## 9. Open Inputs Still Needed (fill these in, or tell the agent to ask you)

- [ ] Final project name (replace `flaring` throughout)
- [ ] Final target-client persona (freelancer payroll vs DAO treasury vs other — pick one)
- [ ] GitHub account/org the repo will live under, and repo name
- [ ] Do you already have a Coston2 wallet funded from the faucet, or does the agent need to walk you through that first?
- [ ] Xaman (or other XRPL wallet) installed and test XRPL account ready for the demo recording?
- [ ] Demo video hosting preference (unlisted YouTube, Loom, direct upload to DoraHacks?)
- [ ] Solo, or is anyone else joining to split Phase 1 / Phase 2 / demo-and-writeup work?
- [ ] Confirm the exact submission-deadline timezone from the DoraHacks countdown before treating any specific local time as final

---

## 10. Build Sequence (hours are from whenever you start executing this spec)

1. **Hour 0:** Message Flare support/X about FCC access (§6.7). In parallel, clone `flare-viem-starter`, fund a fresh Coston2 wallet from the faucet, get FXRP from the same faucet.
2. **Hour 0–1:** Run the starter's "State Lookup" script successfully against Coston2 — this is your proof the toolchain works, equivalent to the "prove the scaffold deploys" step from the earlier plan.
3. **Hour 1–2:** Lock the exact policy rule (a single hardcoded spending limit) and the exact demo narrative (one sender, one recipient, one over-limit rejection, one under-limit success).
4. **Hour 2–8:** Build the policy-gated payout flow: Smart Account custom instruction → policy contract check → FXRP delivery to recipient's personal account. Get this working end-to-end on Coston2 before touching UI.
5. **Hour 8–10:** Minimal front end (a functional single page is enough — don't over-invest here).
6. **Hour 10–11:** Record the demo the moment the happy path works, even roughly — insurance against later hours running long.
7. **Hour 4 checkpoint:** Decide go/no-go on Phase 2 (§6.7) based on Phase 1 progress and whether FCC access came through.
8. **Remaining hours:** Buffer, README/submission writeup (map directly to §2's checklist), Phase 2 if still in play, final Coston2 deployment verification, submit with margin before the deadline — not at the buzzer.

---

*End of spec. This is a living document — update the placeholders in §9 and re-share with the agent harness once decided.*
