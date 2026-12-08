# One-Shot TypeScript Prompt Formula

[![make.fun competition](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sirkewkew/typescript-prompt-formula-source/rank.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sirkewkew/typescript-prompt-formula-source/reward.svg)](https://make.fun/c/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the make.fun competition **One-Shot TypeScript Prompt Formula**
(`u-gabrieldo-one-shot-typescript-prompt-formula-7166b351`).

## The entry

A compact, reusable prompt formula (988 characters, within the 1–1000 gate)
a developer pastes to an AI coding agent to ship a clean, zero-bug
TypeScript app in a single pass — with placeholders for the app, the features
and the stack, plus short stack variants.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the formula to
`/output/entry.txt` (override with `$ENTRY_OUTPUT` for local testing), then
chmods it `0644` so the grader can read it as another user, and enforces the
1–1000 character gate before writing.

## Why this formula

- **Role + goal:** a senior TypeScript engineer building `{{APP}}` in one
  pass, zero bugs — the agent knows the bar before it writes a line.
- **Strict typing, no escape hatches:** strict mode, no `any`, no unchecked
  `as` casts, no `@ts-ignore` / `@ts-expect-error`, no non-null assertion
  without a justifying comment, explicit return types everywhere.
- **Explicit errors:** no silent or empty catch; every failure returns a
  typed `Result` or throws a named error; all I/O validated with Zod.
- **Tests first:** a failing test per feature, covering happy path, edge
  cases and every error branch.
- **Non-negotiable gate:** `npm run build`, `npm run lint`, `npm test` must
  all pass with zero warnings; any failure means fix and rerun the whole gate.
- **Verification loop:** the agent may only say "shipped" after pasting the
  gate output and the test count (N passed, 0 failed) as proof — no green
  output means NOT SHIPPED.
- **Reusable:** `{{APP}}`, `{{FEATURES}}`, `{{STACK}}` placeholders and
  React+Vite / Node+Express / CLI variants, so the same formula works on the
  next project unchanged.
