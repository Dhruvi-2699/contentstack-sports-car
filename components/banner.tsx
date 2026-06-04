import Image from "next/image";
import Link from "next/link";
import type { BannerViewModel } from "@/types/banner";
import { s } from "./banner.styles";

export function Banner({ banner }: { banner: BannerViewModel }) {
  const { title, eyebrow, bodyHtml, cta, image } = banner;

  return (
    <section className={s.section}>
      <div className={s.glowLeft} aria-hidden />
      <div className={s.glowRight} aria-hidden />

      <div className={s.container}>
        <div className={s.content}>
          {eyebrow ? <span className={s.eyebrow}>{eyebrow}</span> : null}
          <h1 className={s.title}>{title}</h1>
          {bodyHtml ? (
            <div
              className={s.body}
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />
          ) : null}
          {cta ? (
            <div className={s.ctaWrap}>
              <Link
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={s.cta}
              >
                {cta.label}
                <span aria-hidden>→</span>
              </Link>
            </div>
          ) : null}
        </div>

        {image ? (
          <figure className={s.figure}>
            <div className={s.imageGlow} aria-hidden />
            <div className={s.imageFrame}>
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={600}
                className={s.image}
                priority
              />
            </div>
            {image.caption ? (
              <figcaption className={s.caption}>{image.caption}</figcaption>
            ) : null}
          </figure>
        ) : null}
      </div>
    </section>
  );
}
