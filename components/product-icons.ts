/**
 * Product marks: 48px grid; new ones use a 2.5px stroke, ink plus one accent.
 *
 * Inline strings, not `?raw` files: `blume.config.ts` is jiti-loaded and passes
 * them to search, where an image path would become an unstyled `<img>`.
 * Hover motion lives in `theme.css` (`.mark-*`).
 */
const mark = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="none" class="mark-svg" aria-hidden="true">${body}</svg>`;

export const PRODUCT_ICONS = {
  codemap: mark(
    `<rect class="mark-ink" x="8" y="8" width="32" height="32" rx="8" stroke-width="2.5"/><path class="mark-ink" d="M15 16h9M15 22h4" stroke-width="2.5" stroke-linecap="round"/><rect class="mark-move mark-press" x="24" y="24" width="10" height="10" rx="2.5" fill="var(--sc-codemap)"/>`,
  ),
  persist: mark(
    `<circle class="mark-ink" cx="24" cy="24" r="17" stroke-width="2.5" stroke-dasharray="2.6 4.1" stroke-linecap="round"/><circle class="mark-ink" cx="24" cy="24" r="9.5" stroke-width="2.5"/><g class="mark-dial"><path d="M24 24v-7" stroke="var(--sc-persist)" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="24" r="2" fill="var(--sc-persist)"/></g>`,
  ),
  // Layers and Verdict keep their product-site marks, scaled to this grid.
  layers: mark(
    `<g transform="translate(2.4 3.75) scale(1.8)"><rect x="2" y="17" width="20" height="3.5" rx="1" fill="currentColor" opacity=".3"/><rect x="3" y="12" width="18" height="3.5" rx="1" fill="currentColor" opacity=".45"/><rect class="mark-move mark-close" x="5" y="7" width="16" height="3.5" rx="1" fill="#0d9488"/><rect class="mark-move mark-open" x="4" y="2" width="14" height="3.5" rx="1" fill="currentColor" opacity=".55"/></g>`,
  ),
  lossless: mark(
    `<path class="mark-ink" d="M6 17v14M42 17v14" stroke-width="2.5" stroke-linecap="round"/><path class="mark-ink mark-move mark-open" d="M18 12h-5v24h5" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path class="mark-ink mark-move mark-close" d="M30 12h5v24h-5" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="4.5" fill="var(--sc-lossless)"/>`,
  ),
  verdict: mark(
    `<g transform="translate(7 7) scale(1.0625)"><rect width="32" height="32" rx="8" fill="#ae2a1e"/><path class="mark-draw" d="M9 10.5 16 22 23 10.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100"/><path d="M11 25.5h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".65"/></g>`,
  ),
} as const;
