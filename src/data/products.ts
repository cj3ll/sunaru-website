import slidingWindow from "@/assets/product-sliding-window.jpg";
import casementWindow from "@/assets/product-casement-window.jpg";
import slidingDoor from "@/assets/product-sliding-door.jpg";
import frenchDoor from "@/assets/product-french-door.jpg";
import tiltTurn from "@/assets/product-tilt-turn.jpg";
import fixedWindow from "@/assets/product-fixed-window.jpg";

export type Product = {
  slug: string;
  name: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    slug: "upvc-windows",
    name: "uPVC Windows",
    description:
      "Premium uPVC windows engineered for Kerala's demanding climate — soundproof, termite-resistant and built to last 25–40 years with zero maintenance.",
    features: [
      "Soundproof / noise-reducing profiles",
      "High weather & termite resistance",
      "Low maintenance — easy to wipe clean",
      "25–40 year lifespan vs 10–15 years for wood",
      "Multi-lock security",
      "Energy efficient & recyclable",
    ],
    image: slidingWindow,
    alt: "White uPVC window with slim frames in a modern Kerala home",
  },
  {
    slug: "upvc-doors",
    name: "uPVC Doors",
    description:
      "Strong, weather-sealed uPVC doors that combine premium aesthetics with multi-point locking security and resistance to Kerala's monsoons and humidity.",
    features: [
      "Multi-point locking system",
      "Weather & water sealed",
      "Termite and rot resistant",
      "No warping or swelling",
      "Low maintenance finish",
      "25–40 year durability",
    ],
    image: slidingDoor,
    alt: "Premium uPVC door with multi-point locking in a Kerala home",
  },
  {
    slug: "mosquito-sliding-doors",
    name: "Mosquito Sliding Doors",
    description:
      "Smooth-operating mosquito sliding doors that let fresh air in and keep insects out — designed for seamless integration with uPVC window and door frames.",
    features: [
      "Smooth sliding operation",
      "Full ventilation with insect protection",
      "Fits standard uPVC frames",
      "Durable fibreglass mesh",
      "Easy to clean and maintain",
      "Corrosion resistant frame",
    ],
    image: casementWindow,
    alt: "Mosquito sliding door on a Kerala home balcony",
  },
  {
    slug: "security-pleated-mosquito-doors",
    name: "Security Pleated Mosquito Doors",
    description:
      "Pleated mosquito doors that fold neatly away when not in use — offering insect protection without compromising on style or natural light.",
    features: [
      "Folds flat when not in use",
      "360° insect protection",
      "High-tension pleated mesh",
      "Suitable for wide openings",
      "Rust-free aluminium frame",
      "Elegant, minimal design",
    ],
    image: frenchDoor,
    alt: "Security pleated mosquito door in a modern Kerala home",
  },
  {
    slug: "invisible-grills",
    name: "Invisible Grills",
    description:
      "Marine-grade stainless steel invisible grills that provide safety without obstructing views — ideal for balconies, windows and staircases.",
    features: [
      "Unobstructed views",
      "Marine-grade SS316 / SS304 wire",
      "Child and pet safety",
      "Corrosion resistant",
      "Easy to clean",
      "Minimal, modern appearance",
    ],
    image: tiltTurn,
    alt: "Invisible grill on a balcony with open view in Kerala",
  },
  {
    slug: "aluminium-angles-cleats",
    name: "Aluminium Angles & Cleats",
    description:
      "High-quality aluminium angles and cleats under the D-glOW brand — including punching angles for mosquito sections, U cleats for square tubes and standard aluminium angles.",
    features: [
      "Punching Angle for Mosquito Section",
      "U Cleat for 32mm Square Tube",
      "Aluminium Angles for 1¼ & 1½ Square Tubes",
      "D-glOW branded quality",
      "Precision cut and formed",
      "Durable anodised finish",
    ],
    image: fixedWindow,
    alt: "D-glOW aluminium angles and cleats for uPVC and mosquito systems",
  },
];
