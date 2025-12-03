export interface Product {
  id: string;
  sku: string;
  name: string;
  link: string;
  shortDescription: string;
  description: string;
  salePrice: string;
  regularPrice: string;
  categories: string;
  images: string[];
  brand: string;
}

export interface SocialContent {
  instagram: {
    caption: string;
    hashtags: string[];
  };
  facebook: {
    post: string;
  };
  youtube: {
    title: string;
    description: string;
  };
  tiktok: {
    caption: string;
    tags: string[];
  };
  videoOverlay: {
    brand: string;
    headline: string;
    subtext: string;
  };
  strategyNote: string;
}