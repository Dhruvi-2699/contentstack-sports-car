export type FooterViewModel = {
  title: string;
  description: string;
  logo: { src: string; alt: string } | null;
  links: { label: string; href: string }[];
  copyright: string | null;
};

export type ContentstackFooterEntry = {
  title: string;
  footer_desc?: string;
  copyright?: string;
  logo?: { url?: string; title?: string };
  group?: {
    quick_link_label?: string;
    quick_link?: { title?: string; href?: string };
  }[];
};
