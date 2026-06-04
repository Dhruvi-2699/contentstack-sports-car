import type {
  CarTestimonialViewModel,
  ContentstackCarTestimonialEntry,
} from "@/types/car-testimonials";
import { stack } from "./stack";

const CONTENT_TYPE = "dhruvi_car_testimonials";

function toCarTestimonialViewModel(
  entry: ContentstackCarTestimonialEntry
): CarTestimonialViewModel {
  return {
    id: entry.uid,
    name: entry.title,
    role: entry.role?.trim() || "",
    quote: entry.multi_line?.trim() || "",
  };
}

export async function getCarTestimonials(): Promise<CarTestimonialViewModel[]> {
  const [entries] = await stack.ContentType(CONTENT_TYPE)
    .Query()
    .toJSON()
    .find();

  return (entries as ContentstackCarTestimonialEntry[]).map(
    toCarTestimonialViewModel
  );
}
