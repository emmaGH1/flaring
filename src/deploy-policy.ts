import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseUnits } from "viem";
import { account, publicClient, walletClient } from "./utils/client";
import { getFxrpAddress } from "./utils/flare-contract-registry";
import { compilePolicyPayout, writePolicyAbi } from "./compile-policy";

const MAX_PER_PAYMENT_FXRP = "5";

async function main() {
  const compiled = compilePolicyPayout();
  writePolicyAbi(compiled.abi);

  const fxrp = await getFxrpAddress();
  const maxPerPayment = parseUnits(MAX_PER_PAYMENT_FXRP, 6);
  console.log("deployer", account.address);
  console.log("fxrp", fxrp);
  console.log("maxPerPayment", maxPerPayment.toString());

  const hash = await walletClient.deployContract({
    account,
    abi: compiled.abi,
    bytecode: compiled.bytecode,
    args: [fxrp, account.address, maxPerPayment],
  });
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  if (!receipt.contractAddress) {
    throw new Error(`deploy tx ${hash} produced no contract address`);
  }

  const deploysPath = join(process.cwd(), "src", "deploys.ts");
  writeFileSync(
    deploysPath,
    `export const policyPayoutAddress = "${receipt.contractAddress}" as const;\n` +
      `export const maxPerPaymentFxrp = ${MAX_PER_PAYMENT_FXRP};\n`,
  );
  console.log("PolicyPayout", receipt.contractAddress);
  console.log("tx", hash);
  console.log("wrote", deploysPath);
}

void main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
