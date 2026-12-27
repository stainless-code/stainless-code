# Stainless Code

**Questions you keep asking.** Open-source tools for developers and their agents.

The site at [stainless-code.com](https://stainless-code.com/). Each tool answers a single question, on your machine or in your app.

Each tool keeps its docs on its own site:

| Tool                                                   | Docs                                                               |
| ------------------------------------------------------ | ------------------------------------------------------------------ |
| [Codemap](https://github.com/stainless-code/codemap)   | [stainless-code.com/codemap](https://stainless-code.com/codemap)   |
| [Persist](https://github.com/stainless-code/persist)   | [stainless-code.com/persist](https://stainless-code.com/persist)   |
| [Layers](https://github.com/stainless-code/layers)     | [stainless-code.com/layers](https://stainless-code.com/layers)     |
| [Lossless](https://github.com/stainless-code/lossless) | [stainless-code.com/lossless](https://stainless-code.com/lossless) |
| [Verdict](https://github.com/stainless-code/verdict)   | [stainless-code.com/verdict](https://stainless-code.com/verdict)   |

## This repo

The company site: what the tools are, who makes them, and where their docs live. The docs themselves are in each tool’s repo.

### Local

```bash
bun install
bun run dev             # local preview
bun run validate
bun run check
bun run build           # → dist/
bun run format          # oxfmt write
bun run format:check
```

Git hooks: Husky + lint-staged on every commit (see `.husky/pre-commit`).
