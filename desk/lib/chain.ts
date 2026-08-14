export const CHAIN_FACTS = {
  productName: "flaring",
  agencyName: "Northline Studio",
  track: "Flare Summer Signal, Bounty 1 only",
  network: "Flare Coston2",
  chainId: 114,
  policyAddress: "0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e",
  fxrpAddress: "0x0b6A3645c240605887a5532109323A3E12273dc7",
  senderSmartAccount: "0xb21BE347eb2036aD906a7352fA133b2FB73e6668",
  contractorSmartAccount: "0xF6a1e2949e05FEbD266108Bf470826a32d6cb3C6",
  senderXrpl: "rQfgrCGgVu6wzQDMgbu2EAmXHsn2yuPe4o",
  contractorXrpl: "ruEjDaqkdbyVBiLHVutk4mUUksvtc97nt",
  coston2Rpc: "https://coston2-api.flare.network/ext/C/rpc",
  explorerBaseUrl: "https://coston2-explorer.flare.network",
  xrplTestnetExplorer: "https://testnet.xrpl.org",
  explorerLogsUrl:
    "https://coston2-explorer.flare.network/api?module=logs&action=getLogs&fromBlock=34027000&toBlock=latest&address=0x35c7ed90b145a1aa11cbf3b3fab4573f9e0da02e",
  githubUrl: "https://github.com/emmaGH1/flaring",

  // Selectors & Topics
  topicReleased:
    "0xea006d9e185879efe3ff0a8bdb8f248f7f9aa776e13e2a2bd3926f61c181d1bd",
  topicHeld:
    "0x40447c75aa5226b3980a39ba9413f3ae15a70c584922834450b0e2ee815adb7a",
  selectorMaxPerPayment: "0x7329966f",
  selectorBalanceOf: "0x70a08231",

  // Demo Specific Real Transactions
  demoTxReleased: {
    amount: "2",
    amountUba: "2000000",
    xrplTxHash:
      "648C997C4FCE24A38C14300ECA07705E284CC66C7E208A6F87DF78D57D675164",
    coston2TxHash:
      "0x876d31fe1fb6beb0dbf6fb3825643f8968eb9a6677d9990177e861feb87ac0d6",
    contractorName: "Contractor",
    purpose: "Within-cap payout",
    date: "14 Aug 2026",
  },
  demoTxHeld: {
    amount: "10",
    amountUba: "10000000",
    xrplTxHash:
      "2DB26BE477F550094E346A4E46318A7D8A4364E112EBCDD88E8FAB7C3BC160FA",
    coston2TxHash:
      "0xd40f388e743d95c91846f909817fd3cc427815d0bab73f07d2403bc02054b26b",
    contractorName: "Contractor",
    purpose: "Over-cap payout",
    date: "14 Aug 2026",
  },
} as const;

export function shortenAddress(addr: string, chars = 4): string {
  if (!addr) return "";
  if (addr.length <= chars * 2 + 2) return addr;
  return `${addr.slice(0, chars + 2)}…${addr.slice(-chars)}`;
}

export function shortenTx(tx: string, chars = 6): string {
  if (!tx) return "";
  if (tx.length <= chars * 2) return tx;
  return `${tx.slice(0, chars + 2)}…${tx.slice(-chars)}`;
}

export function formatFxrpFromHex(hexStr: string): number {
  try {
    if (!hexStr || hexStr === "0x") return 0;
    const cleanHex = hexStr.startsWith("0x") ? hexStr : `0x${hexStr}`;
    const valueBigInt = BigInt(cleanHex);
    return Number(valueBigInt) / 1_000_000;
  } catch {
    return 0;
  }
}

export function formatFxrp(amountUba: string | number): string {
  try {
    const num = typeof amountUba === "number" ? amountUba : Number(amountUba);
    const fxrp = num >= 100_000 ? num / 1_000_000 : num;
    return fxrp.toLocaleString("en-US", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2,
    });
  } catch {
    return "0.0";
  }
}

export function topicToAddress(topic: string | null): string {
  if (!topic) return "";
  const cleaned = topic.startsWith("0x") ? topic.slice(2) : topic;
  return `0x${cleaned.slice(-40)}`;
}
