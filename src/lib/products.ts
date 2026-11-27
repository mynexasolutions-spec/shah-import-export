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
    image: "/new_images/presser_foot_1x1.jpg",
    description: "Picking shoes, torsion rods & cam discs for the picking motion.",
  },
  {
    slug: "projectile-parts",
    name: "Projectile Parts",
    image: "/new_images/Gemini_Generated_Image_sy3cw9sy3cw9sy3c.png",
    description: "Grippers, bodies, returners & scissors for projectile looms.",
  },
  {
    slug: "brake-lining",
    name: "Brake & Lining",
    image: "/new_images/brake_linings_1x1.jpg",
    description: "Durable brake linings for consistent stopping performance.",
  },
  {
    slug: "guide-slide-parts",
    name: "Guide & Slide Parts",
    image: "/new_images/e028ceb6-267f-49c5-b493-e48a0e0c744e.webp",
    description: "Guide rails, guide teeth & slide pieces for smooth travel.",
  },
  {
    slug: "levers-tappets",
    name: "Levers & Tappets",
    image: "/new_images/Gemini_Generated_Image_691aqw691aqw691a.png",
    description: "Roller levers, tappets & plunger pickers built to last.",
  },
  {
    slug: "assemblies",
    name: "Assemblies",
    image: "/new_images/f7e14579-df5b-4372-b130-938e6c53237b.webp",
    description: "Complete picking sets and feeder / opener plate assemblies.",
  },
];

export const applications = ["PU", "TW11", "P7100", "P7150", "Upper Plate", "Feeder / Opener"];

export const products: Product[] = [
  {
    slug: "picking-shoe",
    name: "Picking Shoe",
    oem: ["911322278", "911122190"],
    category: "picking-parts",
    applications: ["PU", "TW11", "P7100"],
    tags: ["PU / TW11 / P7100"],
    image: "/new_images/presser_foot_1x1.jpg",
    order: 1,
  },
  {
    slug: "projectile-returner",
    name: "Projectile Returner",
    oem: ["911826021"],
    category: "projectile-parts",
    applications: ["PU"],
    tags: ["PU 911826021"],
    image: "/new_images/steel_guide_component_1x1.jpg",
    order: 2,
  },
  {
    slug: "brake-lining",
    name: "Brake Lining",
    oem: ["911327083", "911127013"],
    category: "brake-lining",
    applications: ["PU", "TW11", "P7100"],
    tags: ["PU / TW11 / P7100"],
    image: "/new_images/brake_linings_1x1.jpg",
    order: 3,
  },
  {
    slug: "projectile-gripper",
    name: "Projectile Gripper",
    oem: ["911819025", "911118905"],
    category: "projectile-parts",
    applications: ["PU", "TW11", "P7100"],
    tags: ["PU / TW11 / P7100"],
    image: "/new_images/Gemini_Generated_Image_sy3cw9sy3cw9sy3c.png",
    order: 4,
  },
  {
    slug: "guide-rail",
    name: "Guide Rail",
    oem: ["911116162", "911316528"],
    category: "guide-slide-parts",
    applications: ["PU", "TW11"],
    tags: ["PU / TW11"],
    image: "/new_images/e028ceb6-267f-49c5-b493-e48a0e0c744e.webp",
    cover: true,
    order: 5,
  },
  {
    slug: "picking-shoe-set",
    name: "Picking Shoe Set",
    oem: ["Complete Set"],
    category: "assemblies",
    applications: ["PU", "TW11", "P7100", "P7150"],
    tags: ["PU TW11 P7100 P7150"],
    image: "/new_images/f7e14579-df5b-4372-b130-938e6c53237b.webp",
    cover: true,
    order: 6,
  },
  {
    slug: "slide-piece-lifter",
    name: "Slide Piece / Lifter",
    oem: ["911122254", "911122214"],
    category: "guide-slide-parts",
    applications: ["Upper Plate"],
    tags: ["Upper Plate Assembly"],
    image: "/new_images/CNC-Machined Slotted Linkage Arm.png",
    order: 7,
  },
  {
    slug: "feeder-opener-plate",
    name: "Feeder Opener Plate",
    oem: ["911322555", "911322515"],
    category: "assemblies",
    applications: ["Feeder / Opener"],
    tags: ["Feeder / Opener"],
    image: "/new_images/9602d849-afd3-446e-820b-4199092863fa.webp",
    order: 8,
  },
  {
    slug: "projectile-scissors",
    name: "Projectile Scissors",
    oem: ["911800021", "911800031"],
    category: "projectile-parts",
    applications: ["P7150"],
    tags: ["Projectile", "Complete"],
    image: "/new_images/8aa9a111-f283-4824-b1df-c1bfd22eff02.webp",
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
    image: "/new_images/Bronze Splined Pulley Flange.png",
    order: 10,
  },
  {
    slug: "projectile-body",
    name: "Projectile Body",
    oem: ["911820012", "911820022"],
    category: "projectile-parts",
    applications: ["PU", "TW11"],
    tags: ["Projectile", "Gripper"],
    image: "/new_images/Gemini_Generated_Image_vsyi3gvsyi3gvsyi.png",
    order: 11,
  },
  {
    slug: "guide-tooth-threaded-pin",
    name: "Guide Tooth / Threaded Pin",
    oem: ["911116162", "911316162"],
    category: "guide-slide-parts",
    applications: ["TW11", "P7100"],
    tags: ["Guide", "Guide Assembly"],
    image: "/new_images/Golden Triangular Loop Brackets.png",
    order: 12,
  },
  {
    slug: "roller-lever-tappet",
    name: "Roller Lever / Tappet",
    oem: ["911303011", "911303021"],
    category: "levers-tappets",
    applications: ["P7100"],
    tags: ["Lever", "Tappet Roller"],
    image: "/new_images/Gemini_Generated_Image_691aqw691aqw691a.png",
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
    image: "/new_images/Cream Bent Rod Bracket with Dual Pads.png",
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
  return `${p.name} (${oem}) is listed for ${p.applications.join(", ")} applications. Confirm the machine compatibility, current availability and commercial details with our team before ordering.`;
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
  `Hello Shah Global Trade, I want to buy:\n\n*${p.name}*\nOEM: ${p.oem.join(" / ")}${
    qty ? `\nQuantity: ${qty}` : ""
  }\n\nPlease share price and availability.`;
