import Image from "next/image";
import Link from "next/link";
import type { HeaderViewModel } from "@/types/header";
import { s } from "./header.styles";

export function Header({ header }: { header: HeaderViewModel }) {
  const { logo, navItems, cta } = header;

  return (
    <header className={s.header}>
      <div className={s.container}>
        {logo ? (
          <Link href="/" className={s.logoLink}>
            <Image
              src={logo.src}
              alt={logo.alt}
              width={120}
              height={40}
              className={s.logo}
              priority
            />
          </Link>
        ) : (
          <span />
        )}

        {navItems.length > 0 ? (
          <nav className={s.nav} aria-label="Main">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={s.navLink}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}

        {cta ? (
          <Link
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={s.cta}
          >
            {cta.label}
          </Link>
        ) : (
          <span />
        )}
      </div>
    </header>
  );
}
