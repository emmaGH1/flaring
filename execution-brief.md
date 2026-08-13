# flaring — Execution Brief

Load this **together with** `flare-summer-signal-build-spec.md`. Where they conflict, **this brief wins**. The spec is good as north star and submission checklist. Several of its technical claims are wrong against live Flare docs as of 2026-08-13 23:24 UTC+1.

---

## Verdict

Phase 1 is a real, submittable Interoperable Asset Product. Phase 2 is a second product and a weak Confidential Compute story. **Do not start FCC.** Ship Bounty 1 only.

The spec's product sentence is right. Its enforcement model is not. A Solidity `require()` inside a Smart Account user-op does **not** "hold/reject and log" — it reverts the entire direct mint, mints no FXRP, writes no hold event, and leaves XRP in the Core Vault until a `0xE0` recovery payment.

---

## Live facts (fetched 2026-08-13 ~23:25 UTC+1)

| Fact | Live value | Spec | Action |
|---|---|---|---|
| Deadline | DoraHacks countdown ≈ **20.5 h**. Displayed close: **2026-08-14 19:59** (this machine is UTC+1 → **18:59 UTC**). | "~18 h", timezone unconfirmed | Treat the **on-page countdown** as source of truth. Submit by **16:00 local Aug 14**. |
| Hackers | **595** | 459+ | Ignore count. |
| Judging / winners | Aug 15–21 / Aug 24 | "not re-verified" | Confirmed on the live page. |
| Tracks | Two bounties. Form allows "bounty or bounties". Bounty 2 wants a real TEE story. | Multi-track possible | **Submit Bounty 1 only.** |
| FCC proxy port | Official getting-started: tunnel **6674**, `/info`. Indexer ready is **6661**. | 6674 vs 6664 unresolved | Irrelevant if Phase 2 is dropped. If ever touched: read scaffold `docker-compose.yml`, not chat notes. |
| `FlareTeeManager` | Docs say: take from scaffold `config/coston2/deployed-addresses.json`. Do not copy from chat. | `0x1a9C4A0f9D76c0b1D91d22E24E573a9b377618aE` | Do not hardcode. Do not start FCC. |
| Indexer DB creds | Official docs: request from support; older embedded creds have been **rotated**. Host in current guide: `34.38.42.208:3306` / db `indexer`. | Username/password in the spec | **Do not commit the spec's secrets. Do not trust them.** They may already be dead. |
| Starter | https://github.com/flare-foundation/flare-viem-starter is live, TS + Viem + XRPL, has `state-lookup.ts` and `custom-instructions.ts` (`0xFE`) | Correct | Clone this. Do not rewrite XRPL/FDC. |

Sources: [hackathon detail](https://dorahacks.io/hackathon/flaresummersignal/detail), [tracks](https://dorahacks.io/hackathon/flaresummersignal/tracks), [Smart Accounts overview](https://dev.flare.network/smart-accounts/overview.md), [custom instruction](https://dev.flare.network/smart-accounts/custom-instruction.md), [0xFE TS guide](https://dev.flare.network/smart-accounts/guides/typescript-viem/custom-instruction-ts.md), [FCC getting-started](https://dev.flare.network/fcc/guides/getting-started.md), [FCC troubleshooting](https://dev.flare.network/fcc/troubleshooting.md).

---

## What the spec gets wrong (and the fix)

### 1. Policy is not protocol middleware

There is no hook "between Smart Account dispatch and FXRP transfer." `PersonalAccount.executeUserOp(Call[])` runs the calls you packed. The policy contract must be a **call target**.

### 2. Over-limit must hold, not revert

`executeDirectMintingWithData` is atomic. If any inner call reverts (`CallFailed`):

- no FXRP is minted
- no `UserOperationExecuted`
- XRP stays at the Core Vault until a separate `0xE0` skip-memo recovery

That is not a product. It is a stuck-funds incident in the demo.

**Locked rule:** `PolicyPayout.dispatch` never reverts for an over-limit payment. It pulls FXRP, then either releases to the recipient or keeps it and emits `PayoutHeld`.

### 3. Faucet FXRP is not the demo

Faucet FXRP is for isolated contract tests and for C2FLR gas. The product one-liner is an **XRPL Payment → Smart Account → policy → FXRP**. Judges score Flare integration quality. The demo must include a real XRPL payment on the `0xFE` path.

### 4. "No FLR for the end user" is not "no keys for the operator"

The XRPL user pays XRP. The **executor** (our script, using `PRIVATE_KEY`) pays C2FLR gas on `executeDirectMintingWithData`. Also required:

- `XRPL_SEED` with testnet XRP ([XRPL testnet faucet](https://xrpl.org/resources/dev-tools/xrp-faucets))
- `PRIVATE_KEY` with C2FLR ([Coston2 faucet](https://faucet.flare.network/coston2))
- `VERIFIER_API_KEY_TESTNET` + `VERIFIER_URL_TESTNET` (starter `.env.example` has placeholders)
- `XRPL_TESTNET_RPC_URL` (starter default `wss://testnet.xrpl-labs.com`)

Personal-account C2FLR is **not** needed if the user-op only moves FXRP (`call.value = 0`).

### 5. Phase 2 is a trap for this product and this clock

Bounty 2 wants: what runs privately, what is verified on-chain, **why a TEE instead of Solidity**. A spending limit is not confidential. FCC is Docker + Go + named tunnel + indexer + TEE registration on Windows, against a stack that was redeployed mid-hackathon. Put TEE policy enforcement in the README roadmap. Do not clone `fce-extension-scaffold`.

### 6. One limit, not two

The spec lists "max per payment" **or** "max per rolling 24h." Implement **per-payment only**. A second XRPL payment already costs an FDC round; a 24h window adds state and a worse demo.

---

## Locked product

**Track:** Bounty 1 — Interoperable Asset Products only.

**Working name:** `flaring` until renamed. Rename everywhere in the last hour if a better name is picked. Do not block on naming.

**Persona (commit):** A small agency paying contractors in FXRP, with a per-payment cap. Demo example: "Northline Studio paying a contractor."

**One-liner:** An XRPL user sends one payment; a spending-limit policy on Flare either releases FXRP to the contractor's Smart Account or holds it — no seed phrase, no gas token, no extra wallet for the contractor.

**Policy rule:** `MAX_PER_PAYMENT = 5 FXRP` (6 decimals, so `5_000_000`). Owner-configurable after deploy.

**Demo narrative (exactly these two payments):**

1. Agency pays **2 FXRP** → `PayoutReleased` → contractor personal-account balance increases.
2. Agency pays **10 FXRP** → `PayoutHeld` → funds sit in `PolicyPayout`, visible on the page.

**Out of scope (roadmap only):** multisig, FTSO-priced limits, auditor view-keys, rolling windows, FCC/TEE, any UI beyond one page.

---

## Locked architecture

```
XRPL Payment (no destination tag)
  → Core Vault + 42-byte 0xFE memo (keccak256(PackedUserOperation))
  → Executor script (this repo)
       wait 3 XRPL ledgers
       FDC XRPPayment proof (proofOwner = executor EOA)
       AssetManagerFXRP.executeDirectMintingWithData(proof, userOp)
  → MasterAccountController.handleMintedFAssets
  → PersonalAccount.executeUserOp([
       Call: FXRP.approve(policy, amount),
       Call: PolicyPayout.dispatch(recipient, amount)
     ])
  → PolicyPayout
       pullFrom sender personal account
       if amount <= maxPerPayment: transfer to recipient; emit PayoutReleased
       else: keep; emit PayoutHeld
```

Use the starter helpers: `sendHashInstruction` → `executeDirectMintingWithData` → `findUserOperationExecuted`. Do not reimplement encoding, FDC, or XRPL payment.

Resolve `MasterAccountController`, `AssetManagerFXRP`, and FXRP token via `FlareContractRegistry`. Do not hardcode system addresses.

If `DirectMintingDelayed` fires, wait for `executionAllowedAt` and retry the **same** proof. Do not send a second XRPL payment with the same nonce.

If the executor tx reverts, do **not** improvise. Follow the official `0xE0` skip-memo recovery in the starter (`recover-stuck-mint-transaction`). Then stop and report.

---

## Harness (what to put on disk)

This repo starts empty except the spec. Build as a **fork/adaptation of `flare-viem-starter`**, plus one contract and one page.

```
flaring/
  flare-summer-signal-build-spec.md   # original spec (keep)
  execution-brief.md                  # this file
  .gitignore                          # must include .env before first commit
  .env.example                        # no real keys
  .env                                # gitignored
  package.json                        # from starter + a tiny UI script if needed
  src/                                # starter utils + our scripts
    state-lookup.ts                   # unmodified first proof
    custom-instructions.ts            # unmodified second proof
    payout.ts                         # OUR demo script (adapt 0xFE helpers)
    deploy-policy.ts                  # viem deploy, no Foundry required
  contracts/
    PolicyPayout.sol                  # only contract we write
  web/                                # single page, after E2E works
  README.md                           # maps 1:1 to hackathon §2
```

**Why no Foundry/Hardhat tonight:** this machine is Windows. Deploy `PolicyPayout` with `solc` + viem `deployContract`, or a one-file Hardhat script only if solc is painful. Do not add a second full toolchain unless deploy is blocked.

**Do not install FCC. Do not add Flare AI skills as a prerequisite.** Fetch `.md` docs as needed.

---

## Guardrails (agent must not violate)

1. **No FCC / no `fce-*` clone / no Docker TEE / no indexer credentials in any file.**
2. **`.env` in `.gitignore` before the first commit.** `DEPLOYMENT_PRIVATE_KEY` / `PRIVATE_KEY` is a fresh Coston2-only key.
3. **`PolicyPayout.dispatch` must not `require` on over-limit.** Hold + event.
4. **No XRPL destination tags** on Smart Account payments.
5. **One nonce per XRPL payment.** Read `getNonce` immediately before encoding. Wait for finalize or confirmed revert before the next payment.
6. **Do not modify starter utils until `state-lookup.ts` and unmodified `custom-instructions.ts` both succeed** against Coston2.
7. **No UI until `payout.ts` has produced both a `PayoutReleased` and a `PayoutHeld` tx on Coston2.**
8. **No FTSO, no multisig, no Firelight/Upshift, no LayerZero, no rolling 24h window.**
9. **No secrets in README, demo video, or commit history.** Run `git log -p` / a secrets scan before the public push. The indexer username/password in the original spec must never appear in the public repo — consider removing them from the spec before the first public push.
10. **Submit Bounty 1 only.** Honest "what is new" line: scaffold = starting point; `PolicyPayout` + payout script + page = new work tonight.
11. **Record the demo the first time the happy path works**, even if the page is ugly.
12. **Pre-flight mint limits** with the starter `src/fassets/direct-minting-limits.ts` (or equivalent helper) before sending XRP.

---

## Success criteria (Phase 1 is done when all of these are true)

- Coston2 explorer links for: `PolicyPayout` address, one `PayoutReleased` tx, one `PayoutHeld` tx.
- XRPL explorer link for at least one Payment to the Core Vault with a `0xFE` memo.
- Recipient personal-account FXRP balance increased on the released payment.
- Policy contract still holds the over-limit amount.
- One-page UI shows those two events without a private key on screen.
- README covers every item in the hackathon submission list.
- Public GitHub repo with no `.env` and no indexer creds.
- DoraHacks BUIDL submitted to **Bounty 1** before 16:00 local Aug 14.

---

## Timeline (clock times, UTC+1)

Deadline: **Fri Aug 14 19:59 local**. Hard submit target: **16:00**. Do not use the last three hours for features.

| When | Block | Done when |
|---|---|---|
| **23:30–00:30** | Env + prove scaffold | Fresh Coston2 key funded (C2FLR). XRPL testnet account funded. `.env` gitignored. `pnpm run script src/state-lookup.ts` prints a personal-account address. |
| **00:30–01:30** | Prove 0xFE | Unmodified `custom-instructions.ts` emits `UserOperationExecuted`. If this fails, **stop building product** and debug the starter. Nothing else matters. |
| **01:30–03:00** | Policy contract | `PolicyPayout` deployed on Coston2. Owner can set `maxPerPayment`. A viem script can call `dispatch` with faucet FXRP and produce both Released and Held. |
| **03:00–06:00** | Wire XRPL payout | `payout.ts` does under-limit (2 FXRP) end-to-end via 0xFE. Explorer links captured. |
| **06:00–07:30** | Over-limit path | Second payment (10 FXRP) held. Events readable. |
| **07:30–09:00** | One page | Single page: sender, recipient, limit, last events, explorer links. No design investment. |
| **09:00–09:30** | Record demo | 2–4 min: problem → XRPL send → released → over-limit held → Coston2 addresses. |
| **09:30–11:30** | README + BUIDL draft | Map every §2 field. Separate scaffold vs new work. Roadmap includes TEE policy + 24h window. |
| **11:30–16:00** | Buffer | Secrets scan, redeploy check, submit by 16:00. Sleep is allowed. Features are not. |

If the 0xFE starter script is not green by **01:30**, cut the second XRPL payment: demo one live 0xFE under-limit payment, and show over-limit via a direct `dispatch` from the sender personal account funded with faucet FXRP. Still honest. Still Flare. Do not invent a third architecture.

Phase 2 checkpoint from the spec is **cancelled**. Replaced by: if Phase 1 success criteria are all green before 10:00 **and** you still have energy, write a clearer TEE roadmap paragraph. Do not write Go.

---

## Hour-0 checklist (human, not agent)

Do these before or while the agent clones the starter:

- [ ] Coston2 faucet: C2FLR to a **new** EOA. Save the key only in `.env`.
- [ ] Same faucet: FXRP to that EOA (for isolated policy tests).
- [ ] XRPL testnet faucet: XRP to the seed that will be `XRPL_SEED`.
- [ ] Confirm `VERIFIER_API_KEY_TESTNET` — starter placeholder may be inert. If `prepareRequest` fails, that is the blocker, not the policy contract.
- [ ] Pick GitHub repo visibility (must be public for submission).
- [ ] Optional: Xaman for the video. The **reliable** demo path is the scripted `xrpl` Payment. Xaman is garnish.

---

## Submission field drafts (fill, then paste)

- **Selected bounty:** Interoperable Asset Products
- **Target user:** A small agency paying contractors in FXRP with a per-payment cap.
- **How it uses Flare:** XRPL Payment → FAssets direct mint + Smart Account `0xFE` custom instruction → `PolicyPayout` on Coston2 → FXRP to the contractor's auto-created personal account. FDC attests the XRPL payment.
- **What is new tonight:** Official `flare-viem-starter` is the starting point (not our work). New: `PolicyPayout` hold-or-release policy, the payout instruction that targets it, the one-page event viewer, and the Coston2 deployment.
- **Roadmap:** rolling 24h cap; owner/operator UI; TEE-side private limit (FCC) once the public policy is used; Xaman-native memo helper.

---

*Brief compiled 2026-08-13 23:30 UTC+1 after live fetch of DoraHacks + Flare docs. Re-check the DoraHacks countdown before treating 19:59 as final.*
