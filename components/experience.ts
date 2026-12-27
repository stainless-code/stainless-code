/** Experience entries — logos in `public/experience/`. */

/** `dark`/`light` invert via `theme.css`; `color` unchanged. */
export type LogoTone = "color" | "dark" | "light";

export type ExperienceLink = {
  href: string;
  label: string;
  logo?: string;
  logoTone?: LogoTone;
};

export type ExperienceEntry = {
  id: string;
  name: string;
  href: string;
  logo: string;
  logoTone?: LogoTone;
  meta: string;
  body: string[];
  related?: ExperienceLink[];
  roles?: { title: string; dates: string }[];
  /** One-row version for `/team`. */
  summary: { name: string; role: string; note: string; dates: string };
};

export const logoToneClass = (tone: LogoTone = "color"): string => {
  if (tone === "dark") {
    return "logo-tone-dark";
  }
  if (tone === "light") {
    return "logo-tone-light";
  }
  return "";
};

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "softstate",
    name: "SoftState Technologies",
    href: "https://soft-state.com/",
    logo: "/experience/softstate.svg",
    logoTone: "color",
    meta: "Freelance · Lead React Developer · Nov 2022 – Present · Remote",
    body: [
      "Front-end architecture for large products, and first versions of new ones, for SoftState clients including Linus Health and AtScale. The work is contracted through Stainless Code. The client relationships belong to SoftState.",
    ],
    related: [
      {
        href: "https://linushealth.com/",
        label: "Linus Health",
        logo: "/experience/linus-health.svg",
        logoTone: "color",
      },
      {
        href: "https://www.atscale.com/",
        label: "AtScale",
        logo: "/experience/atscale.png",
        logoTone: "color",
      },
    ],
    summary: {
      name: "SoftState Technologies",
      role: "Lead React Developer",
      note: "Linus Health · AtScale",
      dates: "Nov 2022 – Present",
    },
  },
  {
    id: "flowbite",
    name: "Flowbite React · Themesberg",
    href: "https://www.flowbite-react.com/",
    logo: "/experience/flowbite-react.svg",
    logoTone: "color",
    meta: "Core maintainer · Nov 2023 – Present",
    body: [
      "React components for Tailwind CSS, open source and part of the Themesberg family. The maintenance work is public on GitHub.",
    ],
    related: [
      {
        href: "https://themesberg.com/",
        label: "Themesberg",
        logo: "/experience/themesberg.svg",
        logoTone: "dark",
      },
    ],
    summary: {
      name: "Flowbite React",
      role: "Core maintainer",
      note: "Themesberg · open source",
      dates: "Nov 2023 – Present",
    },
  },
  {
    id: "paybilt",
    name: "Paybilt",
    href: "https://paybilt.com/",
    logo: "/experience/paybilt.png",
    logoTone: "dark",
    meta: "Product engineering · Feb 2025 – Sep 2026",
    body: ["Product work at a payments company."],
    summary: {
      name: "Paybilt",
      role: "Product engineering",
      note: "Payments · fintech",
      dates: "Feb 2025 – Sep 2026",
    },
  },
  {
    id: "streamlyne",
    name: "Streamlyne",
    href: "https://www.streamlyneapp.com/",
    logo: "/experience/streamlyne.png",
    logoTone: "color",
    meta: "Product engineering · React Native · May 2025 – Feb 2026",
    body: [
      "A private app that helps families stay organized, built in React Native.",
    ],
    summary: {
      name: "Streamlyne",
      role: "Product engineering",
      note: "React Native · mobile",
      dates: "May 2025 – Feb 2026",
    },
  },
  {
    id: "ledidi",
    name: "Ledidi",
    href: "https://ledidi.com/",
    logo: "/experience/ledidi.png",
    logoTone: "dark",
    meta: "Freelance · Nov 2019 – Oct 2022",
    body: [
      "A secure platform for clinical research: registries, trials and real-world evidence. Two roles:",
    ],
    roles: [
      { title: "React Developer", dates: "Nov 2019 – Jan 2021" },
      { title: "Lead Developer", dates: "Jan 2021 – Oct 2022" },
    ],
    summary: {
      name: "Ledidi",
      role: "React → Lead Developer",
      note: "Clinical research platform",
      dates: "Nov 2019 – Oct 2022",
    },
  },
];
