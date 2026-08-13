import { erc20Abi, parseUnits } from "viem";
import { abi as policyAbi } from "./abis/PolicyPayout";
import { policyPayoutAddress } from "./deploys";
import { account, publicClient, walletClient } from "./utils/client";
import { getPersonalAccountAddress } from "./utils/smart-accounts";
import { getFxrpBalance } from "./utils/fassets";
import { getFxrpAddress } from "./utils/flare-contract-registry";

async function send(label: string, recipient: `0x${string}`, amount: bigint) {
  const fxrp = await getFxrpAddress();
  const approveHash = await walletClient.writeContract({
    account,
    address: fxrp,
    abi: erc20Abi,
    functionName: "approve",
    args: [policyPayoutAddress, amount],
  });
  await publicClient.waitForTransactionReceipt({ hash: approveHash });
  const dispatchHash = await walletClient.writeContract({
    account,
    address: policyPayoutAddress,
    abi: policyAbi,
    functionName: "dispatch",
    args: [recipient, amount],
  });
  const receipt = await publicClient.waitForTransactionReceipt({ hash: dispatchHash });
  console.log(label, "tx", dispatchHash, "status", receipt.status);
  return receipt;
}

async function main() {
  const recipientXrpl = process.env.RECIPIENT_XRPL!;
  const recipient = await getPersonalAccountAddress(recipientXrpl);
  const [beforeRecipient, beforePolicy] = await Promise.all([
    getFxrpBalance(recipient),
    getFxrpBalance(policyPayoutAddress),
  ]);
  console.log("policy", policyPayoutAddress);
  console.log("recipient", recipient);
  console.log("before recipient/policy", beforeRecipient.toString(), beforePolicy.toString());

  await send("under-limit 2 FXRP", recipient, parseUnits("2", 6));
  await send("over-limit 8 FXRP", recipient, parseUnits("8", 6));

  const [afterRecipient, afterPolicy] = await Promise.all([
    getFxrpBalance(recipient),
    getFxrpBalance(policyPayoutAddress),
  ]);
  console.log("after recipient/policy", afterRecipient.toString(), afterPolicy.toString());
}

void main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
