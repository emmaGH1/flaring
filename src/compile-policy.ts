import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import solc from "solc";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = join(root, "contracts", "PolicyPayout.sol");
const abiOut = join(root, "src", "abis", "PolicyPayout.ts");

export type CompiledPolicy = {
  abi: unknown[];
  bytecode: `0x${string}`;
};

export function compilePolicyPayout(): CompiledPolicy {
  const source = readFileSync(sourcePath, "utf8");
  const input = {
    language: "Solidity",
    sources: { "PolicyPayout.sol": { content: source } },
    settings: {
      optimizer: { enabled: true, runs: 200 },
      outputSelection: { "*": { "*": ["abi", "evm.bytecode.object"] } },
    },
  };
  const raw = JSON.parse(solc.compile(JSON.stringify(input))) as {
    errors?: { severity: string; formattedMessage: string }[];
    contracts?: {
      "PolicyPayout.sol": {
        PolicyPayout: { abi: unknown[]; evm: { bytecode: { object: string } } };
      };
    };
  };
  const errors = raw.errors?.filter((e) => e.severity === "error") ?? [];
  if (errors.length > 0) {
    throw new Error(errors.map((e) => e.formattedMessage).join("\n"));
  }
  const contract = raw.contracts?.["PolicyPayout.sol"]?.PolicyPayout;
  if (!contract) {
    throw new Error("solc did not emit PolicyPayout");
  }
  const bytecode = `0x${contract.evm.bytecode.object}` as `0x${string}`;
  if (bytecode === "0x") {
    throw new Error("PolicyPayout bytecode is empty");
  }
  return { abi: contract.abi, bytecode };
}

export function writePolicyAbi(abi: unknown[]): void {
  mkdirSync(dirname(abiOut), { recursive: true });
  const body = `export const abi = ${JSON.stringify(abi, null, 2)} as const;\n`;
  writeFileSync(abiOut, body);
}

if (process.argv[1] && process.argv[1].includes("compile-policy")) {
  const compiled = compilePolicyPayout();
  writePolicyAbi(compiled.abi);
  console.log("Wrote", abiOut);
  console.log("bytecode bytes", (compiled.bytecode.length - 2) / 2);
}
