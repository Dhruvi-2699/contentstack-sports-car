export type HeaderViewModel = {
  logo: { src: string; alt: string } | null;
  navItems: { label: string; href: string }[];
  cta: { label: string; href: string } | null;
};

export type ContentstackHeaderEntry = {
  logo?: { url?: string; title?: string };
  cta_text?: string;
  cta_link?: { title?: string; href?: string };
  nav_items?: {
    label?: string;
    url?: { title?: string; href?: string };
  }[];
};
