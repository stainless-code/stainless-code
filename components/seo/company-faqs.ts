/** Shared FAQ copy — About page body + FAQPage JSON-LD stay in sync. */
export const COMPANY_FAQS = [
  {
    question: "Is Stainless Code a platform?",
    answer:
      "No. The tools don’t depend on each other, and there is nothing hosted to sign up for.",
  },
  {
    question: "How do the tools differ?",
    answer:
      "Each one answers a different question. Codemap: who calls this function? Persist: is my saved state back yet? Layers: can I open a dialog from here? Lossless: what did we decide earlier? Verdict: can this merge?",
  },
  {
    question: "Are they open source?",
    answer:
      "Yes. The source is public in the stainless-code organization on GitHub, under the MIT license.",
  },
  {
    question: "What is llms.txt?",
    answer:
      "A plain-text map of a docs site, written for AI agents. Every tool publishes one, so an agent can go straight to the right page instead of crawling the whole site.",
  },
  {
    question: "Who maintains Stainless Code?",
    answer:
      "Sutu Sebastian, who also founded it. The Team page has links to follow, and the Contact page has an email address.",
  },
  {
    question: "Does Stainless Code take on client work?",
    answer:
      "Yes. Alongside the open-source tools, Sutu Sebastian builds software for companies, in whatever language and stack the project needs. The Experience page shows past projects, and the Contact page has the email address.",
  },
] as const;
