import type {
  ContentstackFooterEntry,
  FooterViewModel,
} from "@/types/footer";
import { stack } from "./stack";

const CONTENT_TYPE = "dhruvi_footer";

function toFooterViewModel(entry: ContentstackFooterEntry): FooterViewModel {
  const logoUrl = entry.logo?.url?.trim();

  return {
    title: entry.title,
    description: entry.footer_desc?.trim() || "",
    logo: logoUrl
      ? {
          src: logoUrl,
          alt: entry.logo?.title?.trim() || entry.title,
        }
      : null,
    links: (entry.group ?? [])
      .map((item) => ({
        label:
          item.quick_link_label?.trim() ||
          item.quick_link?.title?.trim() ||
          "",
        href: item.quick_link?.href?.trim() || "",
      }))
      .filter((item) => item.label && item.href),
    copyright: entry.copyright?.trim() || null,
  };
}

export async function getFooter(): Promise<FooterViewModel> {
  const [[entry]] = await stack.ContentType(CONTENT_TYPE)
    .Query()
    .toJSON()
    .find();

  return toFooterViewModel(entry as ContentstackFooterEntry);
}
