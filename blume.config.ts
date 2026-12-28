import { defineConfig } from "blume";
import { orama } from "blume/search";
import { filesystem } from "blume/sources";

import { COMPANY, MAINTAINER } from "./components/company";
import { CURATED_POPULAR } from "./components/curated-popular";

const title = "Stainless Code";
/** Custom `.astro` pages have no frontmatter — name OG cards (else humanized segment). */
const homeTitle = `${title}: ${COMPANY.tagline}`;
const notFoundTitle = "Page not found";
const { description } = COMPANY;

export default defineConfig({
  title,
  description,

  logo: { image: "/logo.svg", text: title },

  github: {
    owner: "stainless-code",
    repo: "stainless-code",
    branch: "main",
    dir: ".",
  },

  lastModified: "git",

  // Votes are analytics events, and this site has no analytics.
  feedback: false,

  content: {
    sources: [filesystem({ root: "content" })],
  },

  navigation: {
    tabs: [
      { label: "Tools", path: "/products" },
      { label: "About", path: "/about" },
      { label: "Team", path: "/team" },
    ],
    sidebar: { display: "flat" },
  },

  footer: {
    links: [
      { label: "About", href: "/about" },
      { label: "Tools", href: "/products" },
      { label: "Team", href: "/team" },
      { label: "Experience", href: "/experience" },
      { label: "Contact", href: "/contact" },
      { label: "Brand", href: "/brand" },
    ],
    socials: {
      github: COMPANY.orgUrl,
      linkedin: MAINTAINER.linkedin,
      x: MAINTAINER.x,
      bluesky: MAINTAINER.bluesky,
    },
  },

  // Ink on paper. Product colors belong to products (see `theme.css`).
  theme: {
    accent: { light: "#111111", dark: "#ededea" },
    background: { light: "#ededea", dark: "#111110" },
    radius: "md",
    mode: "system",
    fonts: {
      // Curated slug stops at 700; the wordmark and page titles need 800–900.
      display: { name: "Inter Tight", weights: ["400..900"] },
      body: { name: "Inter Tight", weights: ["400..900"] },
      mono: "jetbrains-mono",
    },
  },

  search: {
    provider: orama(),
    popular: CURATED_POPULAR.map(({ href, label, icon }) => ({
      href,
      label,
      icon,
    })),
  },

  markdown: {
    externalLinks: true,
    code: {
      icons: true,
      theme: { light: "github-light", dark: "github-dark" },
    },
  },

  toc: { minHeadingLevel: 2, maxHeadingLevel: 3 },

  agents: {
    llmsTxt: true,
    agentReadability: true,
  },

  seo: {
    og: {
      enabled: true,
      fonts: [
        { name: "Inter Tight", weight: [400, 600] },
        { name: "JetBrains Mono", weight: 400 },
      ],
      logo: "public/brand/og-mark.svg",
      palette: {
        accent: "#111111",
        background: "#ededea",
        border: "#cfcfca",
        foreground: "#111111",
        muted: "#5e5e5a",
      },
      titles: { "/": homeTitle, "/404": notFoundTitle },
    },
    sitemap: true,
    robots: true,
    structuredData: true,
  },

  deployment: {
    site: "https://stainless-code.com",
    base: "/",
  },
});
