import { PRODUCTS } from "../pages/_home/products";
import { PRODUCT_ICONS } from "./product-icons";

/** Cmd+K empty-state + 404 — hub pages, then product docs URLs. */
export const CURATED_POPULAR = [
  { href: "/products", label: "Tools", icon: "package" },
  { href: "/about", label: "About", icon: "info" },
  { href: "/team", label: "Team", icon: "users" },
  { href: "/experience", label: "Experience", icon: "briefcase" },
  { href: "/contact", label: "Contact", icon: "mail" },
  ...PRODUCTS.map((product) => ({
    href: product.href,
    label: product.name,
    icon: PRODUCT_ICONS[product.icon],
  })),
] as const;
