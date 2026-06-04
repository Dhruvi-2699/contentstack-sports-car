import type {
  CarFeatureViewModel,
  ContentstackCarFeatureEntry,
} from "@/types/car-features";
import { stack } from "./stack";

const CONTENT_TYPE = "dhruvi_car_features";

function toCarFeatureViewModel(
  entry: ContentstackCarFeatureEntry
): CarFeatureViewModel {
  const imageUrl = entry.image?.url?.trim();

  return {
    id: entry.uid,
    title: entry.title,
    description: entry.feature_description?.trim() || "",
    image: imageUrl
      ? {
          src: imageUrl,
          alt:
            entry.image?.description?.trim() ||
            entry.image?.title?.trim() ||
            entry.title,
        }
      : null,
  };
}

export async function getCarFeatures(): Promise<CarFeatureViewModel[]> {
  const [entries] = await stack.ContentType(CONTENT_TYPE)
    .Query()
    .toJSON()
    .find();

  return (entries as ContentstackCarFeatureEntry[]).map(toCarFeatureViewModel);
}
