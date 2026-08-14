export type PaymentStatus = "released" | "held";

export interface PaymentEvent {
  id: string;
  kind: PaymentStatus;
  amount: string; // e.g. "2.0"
  amountRaw: string; // UBA
  sender: string;
  recipient: string;
  txHash: string;
  xrplTxHash?: string;
  blockNumber: number;
  timestamp: number;
  formattedDate: string;
  contractorName: string;
  memoDescription: string;
  isRealDemo?: boolean;
}

export interface SlipData {
  id: string;
  amount: number; // e.g. 2 or 10
  amountDisplay: string; // "2 FXRP" or "10 FXRP"
  contractorName: string; // "L. VALENTINE" or "M. HESSE"
  purpose: string; // "RETAINER" or "STUDIO BUILD-OUT PHASE 3"
  unitsDescription: string; // "2 units • Wire transfer • 03.10.25"
  date: string; // "03.11.25"
  approver: string; // "L. Moreau"
  status: "idle" | "in_flight" | "released" | "held";
  coston2Tx: string;
  xrplTx: string;
  heldReason?: string;
}

export interface ChainStats {
  maxPerPayment: number; // in FXRP, e.g. 5
  heldBalance: number; // in FXRP, e.g. 10 or 18
  policyAddress: string;
  fxrpAddress: string;
  senderSmartAccount: string;
  contractorSmartAccount: string;
  senderXrpl: string;
  contractorXrpl: string;
  lastUpdated: string;
  isFallback?: boolean;
}

export interface DemoStep {
  timeRange: string;
  title: string;
  description: string;
  voiceover: string;
  slipType: "none" | "release_2" | "hold_10" | "summary";
}
