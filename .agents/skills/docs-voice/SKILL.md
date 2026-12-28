---
name: docs-voice
description: Voice, tone, and format for the Stainless Code company hub. Use when authoring or editing landing, About, Products, footer, or OG/description copy — or deciding brand beat vs capacity pitch.
---

# Docs voice — Stainless Code hub

Mixture of Codemap / Persist / Layers / Lossless / Verdict docs-voice, thinned for a **company index** (not a product docs tree). Keep landing, About, Products, and footer reading like one voice.

Landing shape borrows clarity from peer org hubs (category claim → why → browse → CTA) without their hype, stats, or partner walls.

## Voice in one line

One developer talking to another: concrete, dry, honest about scope. If a visitor would need the docs to follow the sentence, it belongs in the docs.

## Do

- **Every product leads with its question.** One question a user would really ask, then the product name ("Can this merge?" → Verdict). Questions live in `pages/_home/products.ts`; a new product needs one before it goes on the panel.
- **Describe what products do, not what they are written in.** Say the plain version: "nothing flashes empty", not "no hydrate flash"; "files", not "the tree"; "summarized", not "summary pointers".
- **No "we" or "us".** Stainless Code is one person. Name Stainless Code, name Sutu Sebastian, or address the reader.
- **No em dashes in visible copy.** End the sentence or use a comma (see `unslop`).
- **Say when not to use a tool** where the docs already concede it. It earns more trust than another feature.
- **Landing rhythm:** Hero (H1 + tool panel) → Why (3 principles) → Tools → Where to next. Section titles are plain labels; principle titles end in a period.
- **Page titles are two lines:** the page name, then one plain fact in grey ("Team / of one."). Second lines live in `components/pages.ts`.
- **Lead with the question, then the tool that answers it.**
- **Product rows: name, question, one plain line about what it works with.** The panel answers the question (`detail`); the row (`pitch`) must add something new.
- **SEO without stuffing.** Prefer natural phrases people search (`open-source`, `developer tools`, `AI agents`, `code review`) inside honest sentences.
- **One idea per sentence in leads.** Short claim first, then expand.
- **Outbound to products.** Absolute product URLs. Hub owns company chrome only.
- **About earns unique facts.** Hub vs product docs, how to contribute/issues, MIT/org — not a paste of the home pitch. FAQ answers live in `components/seo/company-faqs.ts` (body + FAQPage schema).
- **Tools page: when to use each.** Start from the situation the reader is in, then what the tool does about it.
- **Team & Contact are honest.** One-person org today (`components/company.ts`). No fake teammates or invented Stainless Code customers. Social links only when real (GitHub, LinkedIn, X, Bluesky).
- **Tools first, client work second.** Stainless Code also takes on client work, in any language or stack, so never narrow it to one. Say it plainly in the closing plates, Team, About and Contact. Never claim availability, rates or results, and never put client names on the home page.
- **Experience ≠ client wall.** `/experience` is founder background under Sutu Sebastian (including pre–Stainless Code work such as Ledidi). SoftState portfolio clients stay attributed to SoftState — never “Trusted by” on the Stainless Code home.

## Don't

- Don't open a page with a 60+ word sentence.
- Don't restate the frontmatter `description` in the first body sentence on MDX pages.
- Don't enumerate the current package set in brand beat, site description, or hero copy. The hero panel and footer list packages from `pages/_home/products.ts`; never type names by hand. Never number or count products: more are coming, and a count tells a visitor nothing.
- Don't advertise hosting topology or the docs framework in capacity / SEO / public copy.
- **Equal treatment on Tools.** Every tool gets the same section: when to use it, when not to, the questions it answers, a docs link. Never deepen one tool without the others.
- Read the tool's own repo (why, guides, limits) before writing about it, and check claims against the released version. Don't imply anything about other tools.
- Don't sell a default or a setting ("two reviewers", "runs every hour"). Users can change it and a release can too. Say what holds in every configuration.
- Don't manufacture social proof, download counts, partner logos, or maturity adjectives ("production-grade", "battle-tested", "world-class").
- Don't hype ("blazing-fast", "revolutionary", "AI-powered" as decoration).
- Don't apologize for scope with "small" / "tiny" / "little".
- Don't clone product Guides trees or peer-site merch/stats sections.

## Canonical patterns (use verbatim)

- **Brand one-liner:** "Open-source tools for developers and their agents."
- **Home H1:** "Questions you keep asking"
- **Home title / OG:** `Stainless Code: tools for developers and their agents` (`COMPANY.tagline`)
- **Site / OG / npm-style description** (`COMPANY.description`):
  "Open-source tools for developers and their agents. Each one answers a question you keep asking, like who calls this function or can this merge."
- **Why principles (landing + About):** Yours to run. One at a time. Agents can read it.
- **Public word for the products:** "tools". "Library" only where a page is about one that is.
- **Product signature:** the navigation bar of a product site shows the company mark, a divider, then the product logo. No "by" line next to it. Where images do not work (terminals, npm), write "by Stainless Code".
- **Logos:** `/brand` is the reference. Every mark is drawn once in `components/brand/drawings.ts`; downloads live in `public/brand/stainless-code/`.
- **Product copy** lives in `pages/_home/products.ts`. Don’t paste `llms.txt` blurbs here: they are written for people already in the docs.

## Verify

```bash
bun run validate -- --strict && bun run check -- --isolated && bun run build && bun run audit
```
