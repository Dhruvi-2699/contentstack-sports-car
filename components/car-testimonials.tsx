import type { CarTestimonialViewModel } from "@/types/car-testimonials";
import { s } from "./car-testimonials.styles";

export function CarTestimonials({
  testimonials,
}: {
  testimonials: CarTestimonialViewModel[];
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className={s.section}>
      <div className={s.container}>
        <div className={s.fadeLeft} aria-hidden />
        <div className={s.fadeRight} aria-hidden />
        <ul className={s.track}>
          {testimonials.map((item) => (
            <li key={item.id} className={s.card}>
              {item.quote ? <p className={s.quote}>{item.quote}</p> : null}
              <div className={s.footer}>
                <p className={s.name}>{item.name}</p>
                {item.role ? <span className={s.role}>{item.role}</span> : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
