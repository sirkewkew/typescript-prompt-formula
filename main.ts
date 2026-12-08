// One-Shot TypeScript Prompt Formula
// Writes a reusable prompt formula to /output/entry.txt (or $ENTRY_OUTPUT).
// Deterministic, no network, no dependencies. Node 22+ (type stripping).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, resolve } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. Build {{APP}}: {{FEATURES}} using {{STACK}} — in one pass, zero bugs.

RULES (non-negotiable): strict mode on; every value typed — no any, no unchecked \`as\` casts, no @ts-ignore, no @ts-expect-error, no non-null assertion without a justifying comment; explicit return type on every function; no unused vars/imports; no hardcoded secrets; validate all I/O with Zod. Handle every error explicitly: no silent or empty catch; each failure returns a typed Result or throws a named error.

TESTS: failing test first for each feature; cover happy path, edge cases, and every error branch.

GATE: \`npm run build\`, \`npm run lint\`, \`npm test\` must all pass with zero warnings before you stop; on any failure, fix and rerun the whole gate.

VERIFY: before saying shipped, paste the gate output and test count (N passed, 0 failed) as proof. No green output = NOT SHIPPED, keep fixing.

VARIANTS: {{STACK}} = React+Vite | Node+Express | CLI. Swap only {{STACK}}.
`;

const outPath = resolve(process.env.ENTRY_OUTPUT ?? "/output/entry.txt");
const text = FORMULA.trimEnd() + "\n";

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry length ${text.length} outside the 1-1000 gate`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${text.length} chars to ${outPath}`);
