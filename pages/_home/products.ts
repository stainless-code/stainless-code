/**
 * Featured product index. `detail` answers the question on the panel; `pitch` is
 * the row below it and adds what it works with, so the two never repeat.
 * `question` is what the product answers; it leads wherever a product appears.
 * `glyph` is the 9×9 pixel mark on the panel keys: `#` lit, `.` off.
 */
export const PRODUCTS = [
  {
    name: "Codemap",
    kind: "Query",
    question: "Who calls this function?",
    pitch:
      "Symbols, imports and calls in one local index. Query it with SQL, from the command line or over MCP.",
    detail:
      "Codemap indexes your code into a local SQLite file, so you or your agent can ask once instead of opening file after file.",
    command: "bunx @stainless-code/codemap",
    href: "https://stainless-code.com/codemap",
    github: "https://github.com/stainless-code/codemap",
    npm: "@stainless-code/codemap",
    icon: "codemap",
    code: "IDX",
    spec: "SQL·INDEX",
    glyph: [
      ".........",
      ".#######.",
      ".#.##..#.",
      ".#.....#.",
      ".#..##.#.",
      ".#..##.#.",
      ".#.....#.",
      ".#######.",
      ".........",
    ],
  },
  {
    name: "Persist",
    kind: "Storage",
    question: "Is my saved state back yet?",
    pitch:
      "Works with Zustand, Redux, Pinia, TanStack Store and your own stores. Saves to localStorage, IndexedDB or a backend you write.",
    detail:
      "Persist saves any store to any storage and tells your UI the moment it is restored, so nothing flashes empty.",
    command: "npm i @stainless-code/persist",
    href: "https://stainless-code.com/persist",
    github: "https://github.com/stainless-code/persist",
    npm: "@stainless-code/persist",
    icon: "persist",
    code: "KV",
    spec: "NO·FLASH",
    glyph: [
      ".........",
      "...###...",
      "..#...#..",
      ".#...#.#.",
      ".#..#..#.",
      ".#.....#.",
      "..#...#..",
      "...###...",
      ".........",
    ],
  },
  {
    name: "Layers",
    kind: "Overlays",
    question: "Can I open a dialog from here?",
    pitch:
      "One headless core, with adapters for React, Vue, Svelte, Solid, Angular and more. The markup and the styling stay yours.",
    detail:
      "Yes, from anywhere. Layers opens dialogs, drawers and toasts from any line of your code, and hands the result back to the line that asked.",
    command: "npm i @stainless-code/layers",
    href: "https://stainless-code.com/layers",
    github: "https://github.com/stainless-code/layers",
    npm: "@stainless-code/layers",
    icon: "layers",
    code: "STK",
    spec: "AWAITABLE",
    glyph: [
      ".........",
      "...#####.",
      ".........",
      ".#######.",
      ".........",
      ".#######.",
      ".........",
      ".#######.",
      ".........",
    ],
  },
  {
    name: "Lossless",
    kind: "Context",
    question: "What did we decide earlier?",
    pitch:
      "An extension for Pi and OpenCode. Long sessions stay inside the context window, and the full history stays searchable.",
    detail:
      "Lossless keeps every message of an agent session word for word. When older messages get summarized, the agent can still search the originals.",
    command: "pi install npm:pi-lossless",
    href: "https://stainless-code.com/lossless",
    github: "https://github.com/stainless-code/lossless",
    npm: "pi-lossless",
    icon: "lossless",
    code: "CTX",
    spec: "VERBATIM",
    glyph: [
      ".........",
      ".##...##.",
      ".#.....#.",
      ".#..#..#.",
      ".#.###.#.",
      ".#..#..#.",
      ".#.....#.",
      ".##...##.",
      ".........",
    ],
  },
  {
    name: "Verdict",
    kind: "Review",
    question: "Can this merge?",
    pitch:
      "Use it from the terminal, a web dashboard, your editor, CI or your own code. Runs dozens of agents, on GitHub, GitLab, Forgejo, Bitbucket and Azure DevOps.",
    detail:
      "Your call. Verdict is an open toolkit for every step of the review, from reading the diff to passing or failing CI. Bring your own agent and decide what blocks a merge.",
    command: "npm i -g @stainless-code/verdict",
    href: "https://stainless-code.com/verdict",
    github: "https://github.com/stainless-code/verdict",
    npm: "@stainless-code/verdict",
    icon: "verdict",
    code: "REV",
    spec: "EVIDENCE",
    glyph: [
      ".........",
      ".#.....#.",
      ".##...##.",
      "..#...#..",
      "..##.##..",
      "...###...",
      "....#....",
      "..#####..",
      ".........",
    ],
  },
] as const;

/** "01", "02", … for numbered rows. Not for products: they are never counted. */
export const moduleNumber = (index: number): string =>
  String(index + 1).padStart(2, "0");
