import { answerPath, bodyPath } from "./brand/drawings";
import type { ToolMark } from "./brand/drawings";

/**
 * Product marks: ink blocks and one colored part, drawn in `brand/drawings.ts`.
 *
 * Inline strings, not `?raw` files: `blume.config.ts` is jiti-loaded and passes
 * them to search, where an image path would become an unstyled `<img>`.
 * Hover motion lives in `theme.css` (`.mark-*`).
 */
const mark = (product: ToolMark, motion: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" class="mark-svg" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${bodyPath(product)}"/><path class="mark-move ${motion}" fill="var(--sc-${product})" d="${answerPath(product)}"/></svg>`;

export const PRODUCT_ICONS = {
  codemap: mark("codemap", "mark-press"),
  persist: mark("persist", "mark-press"),
  layers: mark("layers", "mark-open"),
  lossless: mark("lossless", "mark-fold"),
  verdict: mark("verdict", "mark-drop"),
} as const;
