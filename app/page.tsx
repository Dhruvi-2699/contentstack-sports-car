import { Banner } from "@/components/banner";
import { CarFeatures } from "@/components/car-features";
import { CarTestimonials } from "@/components/car-testimonials";
import {
  getBanner,
  getCarFeatures,
  getCarTestimonials,
} from "@/lib/contentstack";

export default async function Home() {
  const [banner, carFeatures, testimonials] = await Promise.all([
    getBanner(),
    getCarFeatures(),
    getCarTestimonials(),
  ]);

  return (
    <main className="flex-1">
      <Banner banner={banner} />
      <CarFeatures features={carFeatures} />
      <CarTestimonials testimonials={testimonials} />
    </main>
  );
}
