export type Product = {
  slug: string;
  title: string;
  category: "WPC Furniture" | "UPVC Doors" | "Wall Panels" | "UPVC Windows";
  description: string;
  longDescription: string;
  image: string;
  features: string[];
};

export const productCategories = [
  "All",
  "WPC Furniture",
  "UPVC Doors",
  "Wall Panels",
  "UPVC Windows",
] as const;

export const products: Product[] = [
  {
    slug: "wpc-wardrobe",
    title: "WPC Modular Wardrobe",
    category: "WPC Furniture",
    description: "Termite-proof, waterproof wardrobes built for Indian humidity.",
    longDescription:
      "Engineered from wood-plastic composite, our modular wardrobes resist moisture, termites and warping built to outlast traditional plywood units in bathrooms-adjacent bedrooms and coastal climates.",
    image: "/photos/alumica1.jpeg",
    features: ["100% waterproof", "Termite & borer proof", "10-year warranty", "Custom finishes"],
  },
  {
    slug: "wpc-kitchen-cabinet",
    title: "WPC Modular Kitchen",
    category: "WPC Furniture",
    description: "Modular kitchens that shrug off steam, oil and daily wear.",
    longDescription:
      "WPC kitchen cabinets handle splashes, steam and grease without swelling or delaminating a direct upgrade over MDF and plywood carcasses in active kitchens.",
    image: "/photos/alumica2.jpeg",
    features: ["Heat resistant", "Easy to clean", "Zero swelling", "Modern finishes"],
  },
  {
    slug: "wpc-tv-unit",
    title: "WPC TV & Entertainment Unit",
    category: "WPC Furniture",
    description: "Sleek entertainment units with a furniture-grade finish.",
    longDescription:
      "A clean-lined entertainment unit in WPC board, finished to look like solid wood while staying immune to moisture, sagging and pest damage over years of use.",
    image: "/photos/alumica3.jpeg",
    features: ["Scratch resistant", "Lightweight & strong", "Wood-grain finish", "Low maintenance"],
  },
  {
    slug: "upvc-main-door",
    title: "UPVC Main Door",
    category: "UPVC Doors",
    description: "Weatherproof entrance doors with multi-point locking.",
    longDescription:
      "Our UPVC main doors combine a reinforced steel core with weather seals and multi-point locking, giving you security and insulation that wooden doors lose over time.",
    image: "/photos/alumica4.jpeg",
    features: ["Multi-point locking", "Weather sealed", "Sound insulation", "Fire retardant"],
  },
  {
    slug: "upvc-bathroom-door",
    title: "UPVC Bathroom Door",
    category: "UPVC Doors",
    description: "Built for wet areas won't swell, rot or stain.",
    longDescription:
      "Designed specifically for bathrooms and utility areas, these doors handle constant moisture exposure without the swelling, rotting or staining typical of wooden alternatives.",
    image: "/photos/alumica5.jpeg",
    features: ["100% waterproof", "Anti-fungal", "Easy installation", "Wide color range"],
  },
  {
    slug: "3d-wall-panel",
    title: "WPC 3D Wall Panels",
    category: "Wall Panels",
    description: "Textured wall panelling for statement interiors.",
    longDescription:
      "Lightweight 3D-textured WPC panels install quickly over any wall, adding depth and warmth to interiors without the upkeep of natural wood cladding.",
    image: "/photos/alumica6.jpeg",
    features: ["Quick installation", "Sound dampening", "Fade resistant", "Designer textures"],
  },
  {
    slug: "louver-wall-panel",
    title: "WPC Louver Panels",
    category: "Wall Panels",
    description: "Slatted wood-look panels for feature walls and ceilings.",
    longDescription:
      "Louver-style WPC panels bring the warmth of slatted wood to feature walls and false ceilings, with none of the maintenance natural timber demands.",
    image: "/photos/alumica7.jpeg",
    features: ["UV stable", "Moisture proof", "Easy to mount", "Natural wood look"],
  },
  {
    slug: "upvc-sliding-window",
    title: "UPVC Sliding Window",
    category: "UPVC Windows",
    description: "Smooth-glide windows with dust and noise sealing.",
    longDescription:
      "Sliding UPVC windows with multi-chambered profiles cut down dust, noise and heat transfer, while gliding smoothly for years without sagging.",
    image: "/photos/alumica1.jpeg",
    features: ["Dust & noise sealing", "Smooth gliding track", "UV stable profile", "Low maintenance"],
  },
  {
    slug: "upvc-casement-window",
    title: "UPVC Casement Window",
    category: "UPVC Windows",
    description: "Outward-opening windows for maximum ventilation.",
    longDescription:
      "Casement windows in UPVC open fully for maximum airflow and are fitted with weather-stripping that keeps out rain, dust and drafts.",
    image: "/photos/alumica2.jpeg",
    features: ["Full ventilation", "Weatherproof seals", "Corrosion-free hardware", "Energy efficient"],
  },
];
