import type { ReactNode } from "react";

export interface ListingCard {
  id: number;
  name: string;
  location: string;
  age: string;
  detail: string;
  price: string;
  rating: string;
  seller: string;
  condition: "Excellent" | "Good" | "Fair";
  imgSrc: string;
  imgAlt: string;
}

export interface Category {
  label: string;
  ariaLabel: string;
  icon: ReactNode;
}

export interface Step {
  num: string;
  title: string;
  desc: string;
  icon: ReactNode;
}

export interface TrustItem {
  label: string;
  desc: string;
  icon: ReactNode;
}
