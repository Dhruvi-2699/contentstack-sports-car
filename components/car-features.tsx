import Image from "next/image";
import type { CarFeatureViewModel } from "@/types/car-features";
import { s } from "./car-features.styles";

export function CarFeatures({ features }: { features: CarFeatureViewModel[] }) {
  if (features.length === 0) return null;

  return (
    <section className={s.section}>
      <div className={s.divider} aria-hidden />
      <div className={s.container}>
        <div className={s.panel}>
          <ul className={s.grid}>
            {features.map((feature) => (
              <li key={feature.id} className={s.card}>
                <span className={s.accent} aria-hidden />
                {feature.image ? (
                  <div className={s.imageWrap}>
                    <Image
                      src={feature.image.src}
                      alt={feature.image.alt}
                      width={400}
                      height={225}
                      className={s.image}
                    />
                  </div>
                ) : null}
                <div className={s.cardBody}>
                  <h3 className={s.cardTitle}>{feature.title}</h3>
                  {feature.description ? (
                    <p className={s.cardDesc}>{feature.description}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
