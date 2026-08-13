# flaring

Non-custodial FXRP spend cap for XRPL users on Flare.

An agency sends one XRPL `Payment`. Flare Smart Accounts mint FXRP and run a policy check. If the amount is within the per-payment cap, the contractor's auto-created Smart Account receives the FXRP. If not, the FXRP is **held** in the policy contract and logged on-chain. The contractor never needs a seed phrase, gas token, or a separate wallet.

**Hackathon:** [Flare Summer Signal](https://dorahacks.io/hackathon/flaresummersignal/detail) — Bounty 1, Interoperable Asset Products.

## Target user

A small agency paying contractors in FXRP with a hard per-payment cap. Demo persona: Northline Studio paying one contractor.

## Live on Coston2

| Item | Value |
|---|---|
| Policy contract | [`0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e`](https://coston2-explorer.flare.network/address/0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e) |
| Cap | 5 FXRP per payment |
| FXRP | [`0x0b6A3645c240605887a5532109323A3E12273dc7`](https://coston2-explorer.flare.network/address/0x0b6A3645c240605887a5532109323A3E12273dc7) |
| Sender Smart Account | [`0xb21BE347eb2036aD906a7352fA133b2FB73e6668`](https://coston2-explorer.flare.network/address/0xb21BE347eb2036aD906a7352fA133b2FB73e6668) |
| Contractor Smart Account | [`0xF6a1e2949e05FEbD266108Bf470826a32d6cb3C6`](https://coston2-explorer.flare.network/address/0xF6a1e2949e05FEbD266108Bf470826a32d6cb3C6) |

### Demo transactions

**Released (2 FXRP, under cap) via XRPL `0xFE` custom instruction**

- XRPL Payment: [`648C997C4FCE24A38C14300ECA07705E284CC66C7E208A6F87DF78D57D675164`](https://testnet.xrpl.org/transactions/648C997C4FCE24A38C14300ECA07705E284CC66C7E208A6F87DF78D57D675164)
- Coston2: [`0x876d31fe1fb6beb0dbf6fb3825643f8968eb9a6677d9990177e861feb87ac0d6`](https://coston2-explorer.flare.network/tx/0x876d31fe1fb6beb0dbf6fb3825643f8968eb9a6677d9990177e861feb87ac0d6)

**Held (10 FXRP, over cap) via XRPL `0xFE` custom instruction**

- XRPL Payment: [`2DB26BE477F550094E346A4E46318A7D8A4364E112EBCDD88E8FAB7C3BC160FA`](https://testnet.xrpl.org/transactions/2DB26BE477F550094E346A4E46318A7D8A4364E112EBCDD88E8FAB7C3BC160FA)
- Coston2: [`0xd40f388e743d95c91846f909817fd3cc427815d0bab73f07d2403bc02054b26b`](https://coston2-explorer.flare.network/tx/0xd40f388e743d95c91846f909817fd3cc427815d0bab73f07d2403bc02054b26b)
- Policy balance after hold: 18 FXRP (earlier isolated hold of 8 + this 10)

## How it uses Flare

1. The sender pays XRP to the FAssets Core Vault with a 42-byte `0xFE` memo (`keccak256` of a `PackedUserOperation`).
2. An executor submits an FDC `XRPPayment` proof and calls `AssetManagerFXRP.executeDirectMintingWithData`.
3. `MasterAccountController` mints FXRP into the sender's `PersonalAccount` and runs `executeUserOp`.
4. The user-op calls `FXRP.approve(policy)` then `PolicyPayout.dispatch(recipient, amount)`.
5. `dispatch` never reverts on an over-limit payment. It pulls FXRP, then either transfers to the recipient (`PayoutReleased`) or keeps it (`PayoutHeld`).

A Solidity `require()` inside the user-op would revert the entire mint and leave XRP in the Core Vault. Hold-not-revert is the product.

## What is new vs the starter

[`flare-viem-starter`](https://github.com/flare-foundation/flare-viem-starter) is the starting point (Smart Account encoding, FDC, XRPL helpers). That is not our work.

Built for this program:

- `contracts/PolicyPayout.sol` — per-payment cap, hold-or-release
- `src/payout.ts` — XRPL `0xFE` instruction that targets the policy
- `src/deploy-policy.ts` / `src/compile-policy.ts` — Coston2 deploy
- `web/index.html` — event viewer
- Coston2 deployment and the two demo payments above

## Run it

```bash
cp .env.example .env   # PRIVATE_KEY, XRPL_SEED, RECIPIENT_XRPL
pnpm install
pnpm run script src/state-lookup.ts
pnpm run script src/deploy-policy.ts
pnpm run script src/payout.ts 2    # under cap → released
pnpm run script src/payout.ts 10   # over cap → held
```

Open `web/index.html` (or any static file server) to see live events.

Need C2FLR on the executor EOA from the [Coston2 faucet](https://faucet.flare.network/coston2), and testnet XRP on `XRPL_SEED` from the [XRPL testnet faucet](https://xrpl.org/resources/dev-tools/xrp-faucets).

## Roadmap

- Rolling 24h cap
- Owner UI to change the limit and release held funds
- Xaman-native memo helper so the agency never touches a script
- Optional TEE-side private limit (Flare Confidential Compute) once the public policy is in use

## Security

`.env` is gitignored. The deploy key is Coston2-only. Do not commit verifier secrets or private keys.
