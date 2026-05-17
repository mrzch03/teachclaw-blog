# TeachClaw Engineering

Notes on building the agent harness behind TeachClaw — runtime, behavior calibration, evaluation, evolution.

Live: <https://blog.teachclaw.app>

## What this is

A public engineering log of how we build the scaffolding for a K12 AI companion. Bilingual (简体中文 / English).

- **Series I — Runtime & Orchestration**: Claude Agent SDK, Coder + Temporal split, bg-worker.
- **Series II — Behavior Calibration**: overhear companion, letting the model judge silence.
- **Series III — Evaluation**: Substrate + Evaluator, Langfuse trace as behavior replay.
- **Series IV — Evolution**: roadmap.

Start with the foreword: [中文](src/content/docs/intro.md) · [EN](src/content/docs/en/intro.md).

Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build). Deployed via Cloudflare Pages.

## Local dev

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # output to dist/
```

## Contributing

PRs welcome — typo fixes, factual corrections, counter-evidence, requests for the data behind a `TODO: pending measurement`. The product code lives at [mrzch03/clawbox](https://github.com/mrzch03/clawbox) (the project codename; the product itself is TeachClaw).

Author: [Z.Q. Zhang](https://github.com/mrzch03)
