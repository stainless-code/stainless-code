import { defineComponents } from "blume";

import Footer from "./components/blume/Footer.astro";
import Header from "./components/blume/Header.astro";
import MobileMenu from "./components/blume/MobileMenu.astro";
import PageHeader from "./components/blume/PageHeader.astro";
import Pagination from "./components/blume/Pagination.astro";
import ExperienceEntries from "./components/seo/ExperienceEntries.astro";
import FaqSection from "./components/seo/FaqSection.astro";
import PersonJsonLd from "./components/seo/PersonJsonLd.astro";
import TeamMember from "./components/seo/TeamMember.astro";
import GetInTouch from "./components/team/GetInTouch.astro";
import TeamBackground from "./components/team/TeamBackground.astro";

export default defineComponents({
  layout: {
    Footer,
    Header,
    MobileNav: MobileMenu,
    PageHeader,
    Pagination,
  },
  mdx: {
    ExperienceEntries,
    FaqSection,
    PersonJsonLd,
    TeamBackground,
    TeamMember,
    GetInTouch,
  },
});
