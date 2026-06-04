export type CarFeatureViewModel = {
  id: string;
  title: string;
  description: string;
  image: { src: string; alt: string } | null;
};

export type ContentstackCarFeatureEntry = {
  uid: string;
  title: string;
  feature_description?: string;
  image?: { url?: string; title?: string; description?: string } | null;
};
