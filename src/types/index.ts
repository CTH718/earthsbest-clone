// Earth's Best clone — content type definitions

export interface HeroSlide {
  eyebrow: string;
  heading: string;
  body: string;
  cta: { text: string; href: string };
  image: { src: string; alt: string };
  /** Optional second image for layered compositions */
  image2?: { src: string; alt: string };
}

export interface AgeCategory {
  label: string;
  href: string;
  icon: string; // /images/age/xxx@2x.jpg
}

export interface ProductCategory {
  label: string;
  href: string;
  image: string; // /images/category/xxx.jpg
}

export interface FoodPhilosophyPill {
  text: string;
  icon: string; // emoji or /images/ingredients/xxx.jpg
  bg: string;   // Tailwind bg class
}

export interface Product {
  name: string;
  href: string;
  image: string;
  ingredient1?: string;
  ingredient2?: string;
  rating?: number;
}

export interface Recipe {
  title: string;
  href: string;
  image?: string;
}

export interface Article {
  title: string;
  href: string;
  image: string;
  excerpt?: string;
}

export interface Review {
  text: string;
  rating: number;
  reviewer: string;
  images?: string[];
}
