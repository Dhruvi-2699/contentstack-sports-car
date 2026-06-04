import type {
  BannerViewModel,
  ContentstackBannerEntry,
} from "@/types/banner";
import { stack } from "./stack";

const CONTENT_TYPE = "dhruvi_banner";

function toBannerViewModel(entry: ContentstackBannerEntry): BannerViewModel {
  const href = entry.cta_link?.href?.trim();
  const imageUrl = entry.file?.url?.trim();

  return {
    title: entry.title,
    eyebrow: entry.single_line?.trim() || null,
    bodyHtml: entry.rich_text_editor?.trim() || null,
    cta: href
      ? {
          label: entry.cta_link?.title?.trim() || "Learn more",
          href,
        }
      : null,
    image: imageUrl
      ? {
          src: imageUrl,
          alt:
            entry.file?.description?.trim() ||
            entry.file?.title?.trim() ||
            entry.title,
          caption: entry.file?.description?.trim() || null,
        }
      : null,
  };
}

export async function getBanner(): Promise<BannerViewModel> {
  const [[entry]] = await stack.ContentType(CONTENT_TYPE)
    .Query()
    .toJSON()
    .find();

  return toBannerViewModel(entry as ContentstackBannerEntry);
}
