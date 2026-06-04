import Image from "next/image";
import Link from "next/link";
import type { FooterViewModel } from "@/types/footer";
import { s } from "./footer.styles";

export function Footer({ footer }: { footer: FooterViewModel }) {
  const { title, description, logo, links, copyright } = footer;

  return (
    <footer className={s.footer}>
      <div className={s.container}>
        <div className={s.grid}>
          <div className={s.brand}>
            <div className={s.logoRow}>
              {logo ? (
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={40}
                  className={s.logo}
                />
              ) : null}
              <p className={s.title}>{title}</p>
            </div>
            {description ? <p className={s.desc}>{description}</p> : null}
          </div>

          {links.length > 0 ? (
            <nav className={s.linksCol} aria-label={title}>
              <ul className={s.linksList}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={s.link}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>

        {copyright ? <p className={s.bottom}>{copyright}</p> : null}
      </div>
    </footer>
  );
}
