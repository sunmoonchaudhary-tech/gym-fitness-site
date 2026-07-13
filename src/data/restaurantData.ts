import { MenuItem, Review, GalleryItem, SeatingArea } from '../types';

export const RESTAURANT_INFO = {
  name: "L'Ambroisie de l'Or",
  tagline: "SENSORY CULINARY ARCHITECTURE",
  stars: 3,
  phone: "+1 (555) 902-1824",
  email: "reservations@ambroisiedeor.com",
  address: "824 Rue de l'Étoile, Paris, France",
  dressCode: "Formal Attire Required. Jacket required for gentlemen. Denim, athletic wear, and sandals are strictly prohibited.",
  hours: [
    { days: "Tuesday – Saturday", dinner: "18:30 – 23:30", note: "Closed Sunday & Monday" }
  ],
  awards: [
    { year: "2020 – 2026", title: "Three Michelin Stars", organization: "Michelin Guide France" },
    { year: "2024", title: "#4 World's 50 Best Restaurants", organization: "The World's 50 Best" },
    { year: "2025", title: "Grand Award for Wine List", organization: "Wine Spectator" }
  ]
};

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: "s1",
    name: "Heritage Beetroot & Caviar",
    description: "Multi-textured organic heirloom beetroots, Imperial Osetra caviar, crème fraîche infused with horseradish, and delicate dill bronze lace.",
    price: 68,
    category: "starter",
    tags: ["Gluten-Free", "Chef's Signature"],
    dietaryNotes: "Contains dairy and fish. Can be prepared vegetarian without caviar.",
    pairing: "Dom Pérignon Plénitude 2, 2013",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "s2",
    name: "Pan-Seared Hokkaido Scallops",
    description: "U10 sweet scallops, caramelized sunchoke purée, black truffle emulsion, shaved fresh Périgord truffles, and hazelnut brown butter crumble.",
    price: 74,
    category: "starter",
    tags: ["Signature"],
    dietaryNotes: "Contains shellfish and tree nuts.",
    pairing: "Puligny-Montrachet Premier Cru, 2020",
    image: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "s3",
    name: "Truffled Foie Gras Terrine",
    description: "Pressed duck liver cured with Armagnac, layers of wild mushroom gelee, compressed orchard pears, served with freshly toasted brioche leaves.",
    price: 72,
    category: "starter",
    tags: ["Classic French"],
    dietaryNotes: "Contains alcohol and gluten in brioche.",
    pairing: "Château d'Yquem Sauternes, 2015",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&auto=format&fit=crop&q=80"
  },
  // Mains
  {
    id: "m1",
    name: "A5 Wagyu Tenderloin 'Miyazaki'",
    description: "Exquisite Japanese Wagyu, wood-fire charred, glazed with bone-marrow jus, baby turnips cooked in kombu butter, and wild ramps.",
    price: 165,
    category: "main",
    tags: ["Gluten-Free", "Highly Requested"],
    dietaryNotes: "Extremely rich marbling. Dairy in turnip purée.",
    pairing: "Château Margaux 1er Cru Classé, 2012",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "m2",
    name: "Line-Caught Atlantic Turbot",
    description: "Poached gently in seaweed butter, charred white asparagus, baby clam marinière sauce, samphire, and chive oil drops.",
    price: 110,
    category: "main",
    tags: ["Gluten-Free"],
    dietaryNotes: "Contains fish and shellfish.",
    pairing: "Krug Grande Cuvée Champagne",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "m3",
    name: "Restructured Duck à l'Orange",
    description: "Challans duck breast, spiced lavender honey lacquer, blood orange fluid gel, caramelized endive, and duck reduction with orange blossom liqueur.",
    price: 95,
    category: "main",
    tags: ["Signature"],
    dietaryNotes: "Perfect crispy skin.",
    pairing: "Gevrey-Chambertin Premier Cru Pinot Noir, 2018",
    image: "https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=600&auto=format&fit=crop&q=80"
  },
  // Desserts
  {
    id: "d1",
    name: "Gold Leaf Grand Soufflé",
    description: "Dark Madagascar single-origin chocolate soufflé, liquid center of salted caramel, topped with edible 24K gold leaf, and Tahitian vanilla gelato.",
    price: 38,
    category: "dessert",
    tags: ["Vegetarian", "Classic"],
    dietaryNotes: "Baked to order. Please allow 15 minutes preparation.",
    pairing: "Taylor's 20-Year Vintage Tawny Port",
    image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "d2",
    name: "Deconstructed Meyer Lemon Tart",
    description: "Lemon curd ribbon, sweet butter sable crumble, basil sponge, toasted Swiss meringue peaks, and house-churned blood orange sorbet.",
    price: 34,
    category: "dessert",
    tags: ["Vegetarian", "Signature"],
    dietaryNotes: "Citrus and light.",
    pairing: "Tokaji Aszú 5 Puttonyos, 2017",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "d3",
    name: "Matcha Cocoa Zenith Sphere",
    description: "White chocolate matcha dome. Melted tableside with piping hot espresso-cardamom sauce, revealing an interior of sponge cake, and raspberry coulis.",
    price: 36,
    category: "dessert",
    tags: ["Vegetarian", "Sensory Highlight"],
    dietaryNotes: "Contains caffeine.",
    pairing: "Macallan 18-Year Single Malt Sherry Oak",
    image: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?w=600&auto=format&fit=crop&q=80"
  },
  // Fine Wines
  {
    id: "w1",
    name: "Château Margaux 1er Cru Classé",
    description: "The epitome of Bordeaux elegance. Violet, blackcurrant, and cedarwood notes with rich silky tannins. Vintage 2012.",
    price: 240, // per glass, bottle is 1200
    category: "wine",
    tags: ["Prestige Pour"],
    dietaryNotes: "Glass: 240 | Bottle: 1,200",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "w2",
    name: "Dom Pérignon Plénitude 2",
    description: "Spectacular longevity. Toast, dried citrus, iodine, and smoky minerals. An unbelievable pairing for caviar and oysters. Vintage 2004.",
    price: 195,
    category: "wine",
    tags: ["Prestige Pour"],
    dietaryNotes: "Glass: 195 | Bottle: 980",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "w3",
    name: "Puligny-Montrachet 1er Cru 'Les Folatières'",
    description: "Exquisite white Burgundy. Wet stone minerality, roasted hazelnut, white flowers, and brilliant acid precision. Vintage 2020.",
    price: 85,
    category: "wine",
    tags: ["Sommelier Select"],
    dietaryNotes: "Glass: 85 | Bottle: 420",
    image: "https://images.unsplash.com/photo-1516594798947-e65505dbb29d?w=600&auto=format&fit=crop&q=80"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    author: "François-Régis Gaudry",
    role: "Le Guide Michelin Chief Critic",
    rating: 5,
    content: "L'Ambroisie de l'Or transcends simple cooking. Chef Aurelia Laurent treats taste like a master builder treats stone, carving out deep emotional response with scallops that feel like pure silk and beetroots that have the depth of centuries.",
    date: "November 2025",
    source: "Michelin Guide France"
  },
  {
    id: "r2",
    author: "Pete Wells",
    role: "Culinary Columnist",
    rating: 5,
    content: "The A5 Wagyu is an ethereal masterclass, but the tableside Matcha Cocoa Sphere is the showstopper. It is a rare restaurant that can couple high-theatre culinary showmanship with flawless, zero-mistake luxury execution.",
    date: "February 2026",
    source: "The New York Times"
  },
  {
    id: "r3",
    author: "Jancis Robinson",
    role: "Master of Wine",
    rating: 5,
    content: "The cellars at l'Ambroisie de l'Or contain some of the rarest, perfectly preserved bottles in continental Europe. The sommelier matching is highly adventurous yet structurally infallible. A world-class pairing achievement.",
    date: "September 2025",
    source: "Financial Times"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80",
    title: "Heritage Beetroot Composition",
    category: "dish",
    description: "Intricately detailed beetroot cylinders layered with premium caviar and sour horseradish drops."
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80",
    title: "The Main Salon Dining Stage",
    category: "interior",
    description: "Deep charcoal velvet booths separated by custom gold metalwork, beneath hand-crafted crystal chandeliers."
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?w=800&auto=format&fit=crop&q=80",
    title: "The Gothic Vault Wine Crypt",
    category: "cellar",
    description: "Where our vintage Bordeaux and Burgundy rest under 18th-century stone archways."
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?w=800&auto=format&fit=crop&q=80",
    title: "Seared Hokkaido Scallop Close-up",
    category: "dish",
    description: "Scallops seared to exact temperature, served with shaved Périgord truffle ribboning."
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80",
    title: "The Chef's Counter Experience",
    category: "interior",
    description: "12-seat solid dark walnut interactive counter showcasing live micro-plating techniques."
  },
  {
    id: "g6",
    url: "https://images.unsplash.com/photo-1528256846570-87b640826ec3?w=800&auto=format&fit=crop&q=80",
    title: "Vintage Wine Sourcing",
    category: "cellar",
    description: "Our Sommelier uncorking a vintage Pomerol retrieved directly from our temperature-locked vaults."
  }
];

export const SEATING_AREAS: SeatingArea[] = [
  {
    id: "area_main",
    name: "The Grand Salon",
    description: "Beneath soaring crystal arches and gold leaf murals. The visual heart of the restaurant. High elegant atmosphere.",
    premiumSurcharge: 0,
    tables: [
      { id: "t1", number: 10, seats: 2, x: 25, y: 35 },
      { id: "t2", number: 11, seats: 2, x: 25, y: 65 },
      { id: "t3", number: 12, seats: 4, x: 50, y: 50 },
      { id: "t4", number: 14, seats: 4, x: 75, y: 35 },
      { id: "t5", number: 15, seats: 6, x: 75, y: 65 }
    ]
  },
  {
    id: "area_conservatory",
    name: "The Glass Conservatory",
    description: "Surrounded by towering exotic orchids and custom glass lanterns, directly open to the starlit Parisian sky.",
    premiumSurcharge: 25,
    tables: [
      { id: "t6", number: 20, seats: 2, x: 20, y: 40 },
      { id: "t7", number: 21, seats: 2, x: 50, y: 25 },
      { id: "t8", number: 22, seats: 2, x: 80, y: 40 },
      { id: "t9", number: 23, seats: 4, x: 50, y: 70 }
    ]
  },
  {
    id: "area_atelier",
    name: "The Chef's Atelier",
    description: "Stool seating at our magnificent circular raw-walnut counter surrounding the open hearth. 10-course tasting menu exclusive.",
    premiumSurcharge: 50,
    tables: [
      { id: "t10", number: 1, seats: 2, x: 20, y: 50 },
      { id: "t11", number: 2, seats: 2, x: 40, y: 50 },
      { id: "t12", number: 3, seats: 2, x: 60, y: 50 },
      { id: "t13", number: 4, seats: 2, x: 80, y: 50 }
    ]
  },
  {
    id: "area_crypt",
    name: "The Wine Crypt",
    description: "Intimate circular booths surrounded by historic limestone pillars and aging prestigious vintages. Unparalleled romantic privacy.",
    premiumSurcharge: 40,
    tables: [
      { id: "t14", number: 30, seats: 2, x: 30, y: 30 },
      { id: "t15", number: 31, seats: 2, x: 70, y: 30 },
      { id: "t16", number: 32, seats: 4, x: 50, y: 70 }
    ]
  }
];

export const TASTING_EXPERIENCES = [
  {
    id: "t_classic",
    name: "The Grand Symphony",
    description: "Our definitive 8-course culinary masterwork, reflecting Chef Laurent's architectural approach to modern French gastronomy.",
    price: 310,
    courses: [
      "Heritage Beetroot & Caviar",
      "Pan-Seared Hokkaido Scallops",
      "Wild Ramps & Morchella Consommé",
      "Line-Caught Atlantic Turbot",
      "A5 Wagyu Tenderloin 'Miyazaki'",
      "Aged Camembert with Truffle Honey",
      "Deconstructed Meyer Lemon Tart",
      "Matcha Cocoa Zenith Sphere"
    ]
  },
  {
    id: "t_sensory",
    name: "The Terroir & Sea Journey",
    description: "A focused 6-course expedition into cold-water marine life and the absolute finest wild French produce.",
    price: 250,
    courses: [
      "Pan-Seared Hokkaido Scallops",
      "Dill Oyster & Horseradish Cream",
      "Line-Caught Atlantic Turbot",
      "Restructured Duck à l'Orange",
      "Seasonal Cheese Selection",
      "Deconstructed Meyer Lemon Tart"
    ]
  }
];

export const CHEF_PROFILE = {
  name: "Chef Aurelia Laurent",
  title: "Executive Chef & Founder",
  philosophy: "Gastronomy is structural mathematics paired with raw emotional impulse. Every dish is sculpted to satisfy the eye, intrigue the intellect, and devastate the senses.",
  bio: "Born in Lyon and trained under Michelin legends in Paris and Tokyo, Chef Aurelia Laurent has redefined modern culinary geometry. Appointed Chef de Cuisine at 26, she opened L'Ambroisie de l'Or with a singular vision: to treat dinner as sensory performance art, where architecture and agriculture meet.",
  timeline: [
    { year: "2012", event: "Graduated with highest honors from Ferrandi Paris, France's elite culinary institute." },
    { year: "2015", event: "Sous Chef at L'Arpège under Alain Passard, perfecting precision vegetable sculpting." },
    { year: "2018", event: "Moved to Kyoto to study traditional Kaiseki aesthetics, focusing on simplicity and thermal balance." },
    { year: "2020", event: "Founded L'Ambroisie de l'Or, earning Two Michelin Stars in its first 9 months of operation." },
    { year: "2023", event: "Awarded the coveted Third Michelin Star, making her one of France's youngest female three-star chefs." }
  ],
  awards: [
    "Chevalier of the Ordre des Arts et des Lettres, 2024",
    "Best Chef in France (Gault & Millau, 2025)",
    "Pioneer of Sustainable Culinary Architecture, 2026"
  ],
  image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&auto=format&fit=crop&q=80" // High end professional Chef image
};
