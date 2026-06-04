import type { ContentstackHeaderEntry, HeaderViewModel } from "@/types/header";
import { stack } from "./stack";

const CONTENT_TYPE = "dhruvi_header";

function toHeaderViewModel(entry: ContentstackHeaderEntry): HeaderViewModel {
  const logoUrl = entry.logo?.url?.trim();
  const ctaHref = entry.cta_link?.href?.trim();

  return {
    logo: logoUrl
      ? {
          src: logoUrl,
          alt: entry.logo?.title?.trim() || "Logo",
        }
      : null,
    navItems: (entry.nav_items ?? [])
      .map((item) => ({
        label: item.label?.trim() || item.url?.title?.trim() || "",
        href: item.url?.href?.trim() || "",
      }))
      .filter((item) => item.label && item.href),
    cta: ctaHref
      ? {
          label:
            entry.cta_text?.trim() ||
            entry.cta_link?.title?.trim() ||
            "Learn more",
          href: ctaHref,
        }
      : null,
  };
}

export async function getHeader(): Promise<HeaderViewModel> {
  const [[entry]] = await stack
    .ContentType(CONTENT_TYPE)
    .Query()
    .toJSON()
    .find();

  return toHeaderViewModel(entry as ContentstackHeaderEntry);
}
