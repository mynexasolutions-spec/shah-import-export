export type Category = {
  slug: string;
  name: string;
  image: string;
  description: string;
};

export type Product = {
  slug: string;
  name: string;
  oem: string[];
  category: string;
  applications: string[];
  tags: string[];
  image: string;
  /** Photo has a real scene background: fill the tile instead of fitting it. */
  cover?: boolean;
  /** Lower = newer, used for "Latest" sort. */
  order: number;
};

export const categories: Category[] = [
  {
    slug: "picking-parts",
    name: "Picking Parts",
    image: "/images/products/torsion-rod-cam-disc.jpg",
    description: "Picking shoes, torsion rods & cam discs for the picking motion.",
  },
  {
    slug: "projectile-parts",
    name: "Projectile Parts",
    image: "/images/products/projectile-gripper.jpg",
    description: "Grippers, bodies, returners & scissors for projectile looms.",
  },
  {
    slug: "brake-lining",
    name: "Brake & Lining",
    image: "/images/products/brake-lining.jpg",
    description: "Durable brake linings for consistent stopping performance.",
  },
  {
    slug: "guide-slide-parts",
    name: "Guide & Slide Parts",
    image: "/images/products/guide-rail.jpg",
    description: "Guide rails, guide teeth & slide pieces for smooth travel.",
  },
  {
    slug: "levers-tappets",
    name: "Levers & Tappets",
    image: "/images/products/rh-lever.jpg",
    description: "Roller levers, tappets & plunger pickers built to last.",
  },
  {
    slug: "assemblies",
    name: "Assemblies",
    image: "/images/products/picking-shoe-set.jpg",
    description: "Complete picking sets and feeder / opener plate assemblies.",
  },
];

export const applications = ["PU", "TW11", "P7100", "P7150", "Upper Plate", "Feeder / Opener"];

const img = (slug: string) => `/images/products/${slug}.jpg`;

export const products: Product[] = [
  {
    slug: "picking-shoe",
    name: "Picking Shoe",
    oem: ["911322278", "911122190"],
    category: "picking-parts",
    applications: ["PU", "TW11", "P7100"],
    tags: ["PU / TW11 / P7100"],
    image: img("picking-shoe"),
    cover: true,
    order: 1,
  },
  {
    slug: "projectile-returner",
    name: "Projectile Returner",
    oem: ["911826021"],
    category: "projectile-parts",
    applications: ["PU"],
    tags: ["PU 911826021"],
    image: img("projectile-returner"),
    order: 2,
  },
  {
    slug: "brake-lining",
    name: "Brake Lining",
    oem: ["911327083", "911127013"],
    category: "brake-lining",
    applications: ["PU", "TW11", "P7100"],
    tags: ["PU / TW11 / P7100"],
    image: img("brake-lining"),
    order: 3,
  },
  {
    slug: "projectile-gripper",
    name: "Projectile Gripper",
    oem: ["911819025", "911118905"],
    category: "projectile-parts",
    applications: ["PU", "TW11", "P7100"],
    tags: ["PU / TW11 / P7100"],
    image: img("projectile-gripper"),
    order: 4,
  },
  {
    slug: "guide-rail",
    name: "Guide Rail",
    oem: ["911116162", "911316528"],
    category: "guide-slide-parts",
    applications: ["PU", "TW11"],
    tags: ["PU / TW11"],
    image: img("guide-rail"),
    order: 5,
  },
  {
    slug: "picking-shoe-set",
    name: "Picking Shoe Set",
    oem: ["Complete Set"],
    category: "assemblies",
    applications: ["PU", "TW11", "P7100", "P7150"],
    tags: ["PU TW11 P7100 P7150"],
    image: img("picking-shoe-set"),
    order: 6,
  },
  {
    slug: "slide-piece-lifter",
    name: "Slide Piece / Lifter",
    oem: ["911122254", "911122214"],
    category: "guide-slide-parts",
    applications: ["Upper Plate"],
    tags: ["Upper Plate Assembly"],
    image: img("slide-piece"),
    order: 7,
  },
  {
    slug: "feeder-opener-plate",
    name: "Feeder Opener Plate",
    oem: ["911322555", "911322515"],
    category: "assemblies",
    applications: ["Feeder / Opener"],
    tags: ["Feeder / Opener"],
    image: img("feeder-opener-plate"),
    order: 8,
  },
  {
    slug: "projectile-scissors",
    name: "Projectile Scissors",
    oem: ["911800021", "911800031"],
    category: "projectile-parts",
    applications: ["P7150"],
    tags: ["Projectile", "Complete"],
    image: img("projectile-scissors"),
    cover: true,
    order: 9,
  },
  {
    slug: "torsion-rod-cam-disc",
    name: "Torsion Rod & Cam Disc",
    oem: ["911328016", "912528001"],
    category: "picking-parts",
    applications: ["PU", "P7100"],
    tags: ["Torsion", "Switch Wheel"],
    image: img("torsion-rod-cam-disc"),
    order: 10,
  },
  {
    slug: "projectile-body",
    name: "Projectile Body",
    oem: ["911820012", "911820022"],
    category: "projectile-parts",
    applications: ["PU", "TW11"],
    tags: ["Projectile", "Gripper"],
    image: img("projectile-body"),
    order: 11,
  },
  {
    slug: "guide-tooth-threaded-pin",
    name: "Guide Tooth / Threaded Pin",
    oem: ["911116162", "911316162"],
    category: "guide-slide-parts",
    applications: ["TW11", "P7100"],
    tags: ["Guide", "Guide Assembly"],
    image: img("guide-tooth"),
    cover: true,
    order: 12,
  },
  {
    slug: "roller-lever-tappet",
    name: "Roller Lever / Tappet",
    oem: ["911303011", "911303021"],
    category: "levers-tappets",
    applications: ["P7100"],
    tags: ["Lever", "Tappet Roller"],
    image: img("roller-lever"),
    cover: true,
    order: 13,
  },
  {
    slug: "rh-lever-plunger-picker",
    name: "RH Lever / Plunger Picker",
    oem: ["911122286", "911122190"],
    category: "levers-tappets",
    applications: ["PU", "TW11"],
    tags: ["Picking", "PU / TW11"],
    image: img("rh-lever"),
    order: 14,
  },
];

export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.name ?? slug;

export const categoryCount = (slug: string) => products.filter((p) => p.category === slug).length;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productHref = (p: Product) => `/products/${p.slug}`;

/** Short description built from the product data (replace with real copy when available). */
export function productDescription(p: Product) {
  const oem = p.oem[0] === "Complete Set" ? "supplied as a complete set" : `OEM part no. ${p.oem.join(" / ")}`;
  return `${p.name} (${oem}) – a precision replacement spare for projectile weaving machines, used on ${p.applications.join(", ")} applications. Every part is inspected before dispatch and shipped worldwide by Shah Import Export.`;
}

/** Same-category products first, then the rest, excluding the current product. */
export function similarProducts(p: Product, limit = 4) {
  const same = products.filter((x) => x.slug !== p.slug && x.category === p.category);
  const rest = products.filter(
    (x) => x.slug !== p.slug && x.category !== p.category && x.applications.some((a) => p.applications.includes(a)),
  );
  return [...same, ...rest].slice(0, limit);
}

/** WhatsApp text used when buying / enquiring about a product. */
export const productEnquiry = (p: Product, qty?: number) =>
  `Hello Shah Import Export, I want to buy:\n\n*${p.name}*\nOEM: ${p.oem.join(" / ")}${
    qty ? `\nQuantity: ${qty}` : ""
  }\n\nPlease share price and availability.`;
