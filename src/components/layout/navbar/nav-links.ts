export type NavLink = {
  key: "services" | "casos";
  href: string;
  kind: "anchor" | "page";
};

export const NAV_LINKS: readonly NavLink[] = [
  { key: "services", href: "/#servicios", kind: "anchor" },
  { key: "casos", href: "/casos", kind: "page" },
];
