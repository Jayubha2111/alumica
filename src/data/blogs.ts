export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  readTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "wpc-vs-wood",
    title: "WPC vs. Solid Wood: Which Holds Up Better in Indian Homes?",
    excerpt:
      "Humidity, termites and temperature swings put furniture through a lot. Here's how wood-plastic composite compares to traditional timber over a 10-year lifespan.",
    date: "2026-05-12",
    image:
      "https://images.unsplash.com/photo-1581539250439-c96689b516dd?q=80&w=1200&auto=format&fit=crop",
    readTime: "5 min read",
  },
  {
    slug: "upvc-doors-maintenance",
    title: "5 Things Nobody Tells You About Maintaining UPVC Doors",
    excerpt:
      "UPVC doors are low-maintenance, not zero-maintenance. A few simple habits will keep your seals, hardware and finish performing for decades.",
    date: "2026-04-28",
    image:
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=1200&auto=format&fit=crop",
    readTime: "4 min read",
  },
  {
    slug: "choosing-modular-kitchen-material",
    title: "Choosing the Right Material for Your Modular Kitchen",
    excerpt:
      "Plywood, MDF, or WPC? We break down moisture resistance, cost and lifespan so you can pick the right carcass material for your kitchen.",
    date: "2026-04-10",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200&auto=format&fit=crop",
    readTime: "6 min read",
  },
  {
    slug: "wall-panels-interior-trend",
    title: "Why 3D Wall Panels Are Replacing Wallpaper in 2026",
    excerpt:
      "Textured WPC wall panels are showing up in living rooms across Ahmedabad. Here's why interior designers are recommending them over wallpaper and paint.",
    date: "2026-03-22",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1200&auto=format&fit=crop",
    readTime: "3 min read",
  },
];
