import * as Icons from "../components/Icons";
import type { ListingCard, Category, Step, TrustItem } from "../types";

export const heroListings: ListingCard[] = [
  {
    id: 1,
    name: "DeWalt DCD777 Drill",
    location: "Cape Town",
    age: "1 year old",
    detail: "Includes 2 batteries",
    price: "TSH 85,000",
    rating: "4.9",
    seller: "Marco V.",
    condition: "Excellent",
    imgSrc: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80",
    imgAlt: "DeWalt cordless drill on a workbench",
  },
  {
    id: 2,
    name: "Bosch Circular Saw",
    location: "Stellenbosch",
    age: "3 years old",
    detail: "185mm blade",
    price: "TSH 120,000",
    rating: "4.7",
    seller: "Sipho N.",
    condition: "Good",
    imgSrc: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&auto=format&fit=crop&q=80",
    imgAlt: "Circular saw on timber",
  },
  {
    id: 3,
    name: "Stanley No.4 Hand Plane",
    location: "Paarl",
    age: "Vintage",
    detail: "Recently sharpened",
    price: "TSH 32,000",
    rating: "5.0",
    seller: "Anri B.",
    condition: "Fair",
    imgSrc: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&auto=format&fit=crop&q=80",
    imgAlt: "Woodworking hand tools on a surface",
  },
];

export const recentListings: ListingCard[] = [
  {
    id: 4,
    name: "Makita Angle Grinder",
    location: "Bellville",
    age: "2 years old",
    detail: "125mm disc",
    price: "TSH 65,000",
    rating: "4.8",
    seller: "Thabo M.",
    condition: "Good",
    imgSrc: "/makita_angle_grinder.png",
    imgAlt: "A blue Makita angle grinder resting on a dusty construction site surface, showing signs of light use.",
  },
  {
    id: 5,
    name: "100× Pine Boards 2.4m",
    location: "Somerset West",
    age: "Offcut stock",
    detail: "Treated pine",
    price: "TSH 1,800/board",
    rating: "5.0",
    seller: "Lindiwe K.",
    condition: "Excellent",
    imgSrc: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80",
    imgAlt: "Stacked timber pine boards",
  },
  {
    id: 6,
    name: "Hitachi Finish Nail Gun",
    location: "Durbanville",
    age: "4 years old",
    detail: "With nails included",
    price: "TSH 90,000",
    rating: "4.6",
    seller: "Ruan P.",
    condition: "Fair",
    imgSrc: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop&q=80",
    imgAlt: "Professional nail gun tool",
  },
];

export const categories: Category[] = [
  { label: "Power Tools",       ariaLabel: "Browse Power Tools",           icon: <Icons.IconWrench /> },
  { label: "Hand Tools",        ariaLabel: "Browse Hand Tools",            icon: <Icons.IconHammer /> },
  { label: "Lumber",            ariaLabel: "Browse Lumber",                icon: <Icons.IconLumber /> },
  { label: "Concrete & Masonry",ariaLabel: "Browse Concrete and Masonry",  icon: <Icons.IconLayers /> },
  { label: "Scaffolding",       ariaLabel: "Browse Scaffolding",           icon: <Icons.IconScaffold /> },
  { label: "Safety Gear",       ariaLabel: "Browse Safety Gear",           icon: <Icons.IconShield /> },
  { label: "Measuring & Layout",ariaLabel: "Browse Measuring and Layout",  icon: <Icons.IconRuler /> },
  { label: "Garden & Outdoor",  ariaLabel: "Browse Garden and Outdoor",    icon: <Icons.IconLeaf /> },
];

export const steps: Step[] = [
  {
    num: "Step 01",
    title: "List your tool",
    desc: "Snap a photo, set a price, and publish in under 2 minutes. Listings are always free.",
    icon: <Icons.IconPlus />,
  },
  {
    num: "Step 02",
    title: "Connect locally",
    desc: "Chat with buyers or sellers near you. Agree on price and pickup — no shipping required.",
    icon: <Icons.IconChat />,
  },
  {
    num: "Step 03",
    title: "Trade with confidence",
    desc: "Verified seller profiles, buyer ratings, and secure payments protect every deal.",
    icon: <Icons.IconGift />,
  },
];

export const trustItems: TrustItem[] = [
  { label: "Verified Sellers",  desc: "ID verification and community ratings on every profile.", icon: <Icons.IconCheck /> },
  { label: "Secure Payments",   desc: "Funds held in escrow until the deal is confirmed.",       icon: <Icons.IconCard /> },
  { label: "Buyer Protection",  desc: "Something not as described? We'll help resolve it.",      icon: <Icons.IconShieldLg /> },
  { label: "Free Listings",     desc: "Always free to list. No hidden fees for sellers.",        icon: <Icons.IconPlusLg /> },
];
