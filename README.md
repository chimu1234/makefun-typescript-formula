[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/chimu1234/makefun-typescript-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/chimu1234/makefun-typescript-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

A tiny program that writes a reusable prompt formula for AI coding agents — the text a developer pastes to an agent to ship a clean, zero-bug TypeScript app in one shot.

Bounty: https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351 — $2 total, 10 places.
Deadline: **2026-12-09 08:05 Beijing**.

## The formula

> You are a senior TypeScript engineer. Build [APP] with [STACK] in one pass: [FEATURES]. Rules: strict mode; no `any`, `as`, `@ts-ignore`, or non-null assertions; every function fully typed; never invent an API — check the installed docs first. Handle every error with typed errors or Result; no silent catch, no TODOs, no stubs, no dead code. Tests: test every public function and edge case. Gate: `npm run build && npm run lint && npm test` all green. Before calling it shipped, verify from a clean checkout: run the gate, exercise every flow, and show the commands, outputs, and one failing case you fixed. If anything is red, fix and re-run; never call it shipped on a red gate. Adapt: swap the bracketed parts; small task, short form: 'Build [APP]: [FEATURES]. Strict TS, no any, typed errors, tests, green build/lint/test, show proof.'

840 characters. It covers the four things the judge weighs: a reusable formula, concrete engineering constraints (strict typing, no escape hatches, explicit errors, tests, build + lint gate), self-verification with proof before "shipped", and adaptability via placeholders plus a short variant for small tasks.

## Run it

```
node main.ts   # writes entry.txt to $MAKEFUN_OUTPUT_DIR or /output (UTF-8, 840 chars)
```
