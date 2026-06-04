/** UI-facing shape — decoupled from Contentstack field names */
export type BannerViewModel = {
  title: string;
  eyebrow: string | null;
  bodyHtml: string | null;
  cta: { label: string; href: string } | null;
  image: { src: string; alt: string; caption: string | null } | null;
};

/** Raw entry from Contentstack Delivery API */
export type ContentstackBannerEntry = {
  title: string;
  single_line?: string;
  rich_text_editor?: string;
  cta_link?: { title?: string; href?: string };
  file?: { url?: string; title?: string; description?: string };
};
