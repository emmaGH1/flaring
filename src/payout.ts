import { encodeFunctionData, erc20Abi, parseUnits } from "viem";
import { Client, Wallet } from "xrpl";
import { abi as policyAbi } from "./abis/PolicyPayout";
import { policyPayoutAddress } from "./deploys";
import {
  executeDirectMintingWithData,
  findUserOperationExecuted,
  getPersonalAccountAddress,
  sendHashInstruction,
  type Call,
} from "./utils/smart-accounts";
import { computeDirectMintingPaymentAmountXrp, getFxrpBalance } from "./utils/fassets";
import { getFxrpAddress } from "./utils/flare-contract-registry";
import { getXrpBalance } from "./utils/xrpl";

async function main() {
  const netMintXrp = Number(process.argv[2] ?? "2");
  if (!Number.isFinite(netMintXrp) || netMintXrp <= 0) {
    throw new Error("usage: pnpm run script src/payout.ts <netFxrpAmount>");
  }

  const recipientXrpl = process.env.RECIPIENT_XRPL;
  if (!recipientXrpl) {
    throw new Error("RECIPIENT_XRPL is missing from .env");
  }

  const xrplClient = new Client(process.env.XRPL_TESTNET_RPC_URL!, {
    connectionTimeout: 20_000,
  });
  const xrplWallet = Wallet.fromSeed(process.env.XRPL_SEED!);
  const amountUba = parseUnits(String(netMintXrp), 6);

  const [senderAccount, recipientAccount, fxrp, paymentAmountXrp] = await Promise.all([
    getPersonalAccountAddress(xrplWallet.address),
    getPersonalAccountAddress(recipientXrpl),
    getFxrpAddress(),
    computeDirectMintingPaymentAmountXrp({ netMintAmountXrp: netMintXrp }),
  ]);

  console.log("sender XRPL", xrplWallet.address);
  console.log("sender personal account", senderAccount);
  console.log("recipient XRPL", recipientXrpl);
  console.log("recipient personal account", recipientAccount);
  console.log("policy", policyPayoutAddress);
  console.log("dispatch amount (UBA)", amountUba.toString());

  const xrpBalance = await getXrpBalance(xrplWallet.address, xrplClient);
  if (xrpBalance < paymentAmountXrp) {
    throw new Error(
      `Insufficient XRP on ${xrplWallet.address}: have ${xrpBalance}, need ${paymentAmountXrp}`,
    );
  }

  const [senderBefore, recipientBefore, policyBefore] = await Promise.all([
    getFxrpBalance(senderAccount),
    getFxrpBalance(recipientAccount),
    getFxrpBalance(policyPayoutAddress),
  ]);

  const customInstruction: Call[] = [
    {
      target: fxrp,
      value: 0n,
      data: encodeFunctionData({
        abi: erc20Abi,
        functionName: "approve",
        args: [policyPayoutAddress, amountUba],
      }),
    },
    {
      target: policyPayoutAddress,
      value: 0n,
      data: encodeFunctionData({
        abi: policyAbi,
        functionName: "dispatch",
        args: [recipientAccount, amountUba],
      }),
    },
  ];

  const userSide = await sendHashInstruction({
    label: `payout-${netMintXrp}`,
    customInstruction,
    amountXrp: paymentAmountXrp,
    personalAccount: senderAccount,
    xrplClient,
    xrplWallet,
  });

  const { receipt } = await executeDirectMintingWithData({
    xrplTransactionHash: userSide.xrplTransactionHash,
    data: userSide.data,
    value: userSide.totalCallValue,
    xrplClient,
    label: `payout-${netMintXrp}`,
  });

  const event = findUserOperationExecuted(receipt, senderAccount, userSide.nonce);
  const [senderAfter, recipientAfter, policyAfter] = await Promise.all([
    getFxrpBalance(senderAccount),
    getFxrpBalance(recipientAccount),
    getFxrpBalance(policyPayoutAddress),
  ]);

  console.log("UserOperationExecuted", event.args);
  console.log("flare tx", receipt.transactionHash);
  console.log("sender FXRP", senderBefore.toString(), "->", senderAfter.toString());
  console.log("recipient FXRP", recipientBefore.toString(), "->", recipientAfter.toString());
  console.log("policy FXRP", policyBefore.toString(), "->", policyAfter.toString());
}

void main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
