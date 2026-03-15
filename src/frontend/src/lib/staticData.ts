export interface LocalProduct {
  id: number;
  name: string;
  price: number; // cents
  category: string;
  gender: "men" | "women" | "unisex";
  image: string;
  isNew: boolean;
  isBestSeller: boolean;
  description: string;
}

export const PRODUCTS: LocalProduct[] = [
  {
    id: 1,
    name: "Floral Midi Dress",
    price: 18900,
    category: "dresses",
    gender: "women",
    image: "/assets/generated/product-floral-midi-dress.dim_800x1000.jpg",
    isNew: true,
    isBestSeller: false,
    description:
      "A flowing floral midi dress with delicate botanical print. Crafted from lightweight fabric for effortless elegance.",
  },
  {
    id: 2,
    name: "Ribbed Crop Top",
    price: 8900,
    category: "tops",
    gender: "women",
    image: "/assets/generated/product-ribbed-crop-top.dim_800x1000.jpg",
    isNew: false,
    isBestSeller: true,
    description:
      "Fitted ribbed crop top in premium stretch fabric. Versatile and chic for any occasion.",
  },
  {
    id: 3,
    name: "Oversized Hoodie",
    price: 14900,
    category: "hoodies",
    gender: "women",
    image: "/assets/generated/product-oversized-hoodie.dim_800x1000.jpg",
    isNew: true,
    isBestSeller: false,
    description:
      "Relaxed oversized hoodie in neutral beige. Ultra-soft fleece lining for all-day comfort.",
  },
  {
    id: 4,
    name: "Men's Streetwear Hoodie",
    price: 15900,
    category: "streetwear",
    gender: "men",
    image: "/assets/generated/product-mens-streetwear-hoodie.dim_800x1000.jpg",
    isNew: false,
    isBestSeller: true,
    description:
      "Urban-inspired streetwear hoodie in dark charcoal. Clean lines, premium construction.",
  },
  {
    id: 5,
    name: "Minimal Streetwear Set",
    price: 24900,
    category: "sets",
    gender: "unisex",
    image: "/assets/generated/product-matching-streetwear-set.dim_800x1000.jpg",
    isNew: true,
    isBestSeller: true,
    description:
      "Coordinated matching set in soft neutral tones. Mix and match or wear together for the complete look.",
  },
  {
    id: 6,
    name: "Fashion Sunglasses",
    price: 9900,
    category: "accessories",
    gender: "unisex",
    image: "/assets/generated/product-fashion-sunglasses.dim_800x1000.jpg",
    isNew: false,
    isBestSeller: true,
    description:
      "Sleek black frame sunglasses with UV400 protection. A timeless accessory for every wardrobe.",
  },
];

export function formatLocalPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
