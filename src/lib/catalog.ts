export type TradeCategory = {
  name: string;
  examples?: string;
  image: string;
  imageAlt: string;
  pdf?: string;
  href?: string;
  linkLabel?: string;
};

export type BusinessLine = {
  slug: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
  gallery: { image: string; imageAlt: string }[];
  categories: TradeCategory[];
};

const pdf = (name: string) => `/pdfs/${name}`;

export const businessLines: BusinessLine[] = [
  {
    slug: "textiles-apparel",
    name: "Textiles & Apparel",
    summary:
      "Loom spares, fabrics and yarn, ready-made apparel, footwear and textile processing auxiliaries for trade buyers.",
    image: "/new_images/Industrial Loom with White Fabric Roll.png",
    imageAlt: "Textile production equipment in a mill",
    gallery: [
      { image: "/new_images/Industrial Loom with White Fabric Roll.png", imageAlt: "Industrial loom producing a roll of fabric" },
      { image: "/new_images/Gemini_Generated_Image_3upzn33upzn33upz.png", imageAlt: "Natural fabric and yarn materials" },
      { image: "/new_images/ddd1b550-932b-4f5e-bea7-781a2569c298.webp", imageAlt: "Ready-made clothing and footwear range" },
      { image: "/new_images/2906fde3-5613-4c7b-b617-9b17fc263c5e.webp", imageAlt: "Textile processing chemicals in commercial containers" },
    ],
    categories: [
      {
        name: "Textile machinery spares",
        examples: "Picking shoes, projectile parts, brake linings, guide rails and assemblies.",
        image: "/new_images/9602d849-afd3-446e-820b-4199092863fa.webp",
        imageAlt: "Textile loom picking shoe spare",
        href: "/products?category=picking-parts#all-products",
        linkLabel: "Browse loom spares",
      },
      {
        name: "Fabrics & yarn",
        examples: "Fabric catalogue examples include voile, poplin, cambric, oxford, muslin, twill and sateen.",
        image: "/new_images/Gemini_Generated_Image_3upzn33upzn33upz.png",
        imageAlt: "Fabric swatches from the fabrics and yarn catalogue",
        pdf: pdf("ALL TYPES FEBRICS YARN (ISTS) (TGPL).pdf"),
      },
      {
        name: "Ready-made apparel & footwear",
        image: "/new_images/ddd1b550-932b-4f5e-bea7-781a2569c298.webp",
        imageAlt: "Apparel and footwear catalogue image",
        pdf: pdf("ready-made dresses, shoes, girls, and boys, male.pdf"),
      },
      {
        name: "Textile processing chemicals",
        examples: "Dyes and processing auxiliaries shown in the chemicals range.",
        image: "/new_images/2906fde3-5613-4c7b-b617-9b17fc263c5e.webp",
        imageAlt: "Textile processing chemicals catalogue image",
        pdf: pdf("CHEMICALS (ISTS) (TGPL).pdf"),
      },
    ],
  },
  {
    slug: "agriculture",
    name: "Agriculture & Crop Inputs",
    summary:
      "Farm machinery, irrigation equipment, plant nutrition and crop-protection products for vegetable and field-crop supply.",
    image: "/new_images/a81e5830-7881-42a1-aed1-5942493341f4.webp",
    imageAlt: "Agricultural machinery and implements",
    gallery: [
      { image: "/new_images/a81e5830-7881-42a1-aed1-5942493341f4.webp", imageAlt: "Agricultural machinery in a working yard" },
      { image: "/new_images/dcaac58e-4b07-4405-9bb6-d95d91941ec0.webp", imageAlt: "Irrigation equipment beside cultivated fields" },
      { image: "/new_images/dabb1337-a24b-48fa-a531-d07d6ce75240.webp", imageAlt: "Fertilizer and crop input supply" },
      { image: "/new_images/cultivator_multi_tine_alt_1x1.jpg", imageAlt: "Multi-tine cultivator implement" },
    ],
    categories: [
      {
        name: "Agricultural machinery & implements",
        examples: "Rotavators, cultivators, disc harrows, ploughs and seed drills.",
        image: "/new_images/cultivator_multi_tine_alt_1x1.jpg",
        imageAlt: "Farm machinery and implements catalogue image",
        pdf: pdf("AGRICULTURE (ISTS) (TGPL).pdf"),
      },
      {
        name: "Irrigation & farm equipment",
        examples: "Drip and sprinkler systems, pumps, pipes, tanks and sprayers.",
        image: "/new_images/dcaac58e-4b07-4405-9bb6-d95d91941ec0.webp",
        imageAlt: "Irrigation equipment catalogue image",
        pdf: pdf("AGRICULTURE (ISTS) (TGPL).pdf"),
      },
      {
        name: "Vegetable crop inputs",
        examples: "Plant nutrition, micronutrients, herbicides, insecticides and fungicides for crop programmes.",
        image: "/new_images/dabb1337-a24b-48fa-a531-d07d6ce75240.webp",
        imageAlt: "Crop protection products catalogue image",
        pdf: pdf("AGRICULTURE (ISTS) (TGPL).pdf"),
      },
    ],
  },
  {
    slug: "food-ingredients",
    name: "Food & Ingredients",
    summary:
      "Indian grocery, spices, fresh vegetables, confectionery and specialised food products for international enquiries.",
    image: "/new_images/83d4aae7-e2cb-43d1-92ae-3468a2ec88dd.webp",
    imageAlt: "Indian grocery products",
    gallery: [
      { image: "/new_images/83d4aae7-e2cb-43d1-92ae-3468a2ec88dd.webp", imageAlt: "Fresh vegetables at a produce market" },
      { image: "/new_images/45a56ff5-dbff-4374-9b63-e0c739e3eef2.webp", imageAlt: "Indian grocery and dry goods" },
      { image: "/new_images/acda29fc-382d-4209-940f-7952abd79b23.webp", imageAlt: "Indian spices and masala ingredients" },
      { image: "/new_images/a6045a21-3f96-4723-8f33-d98335becc28.webp", imageAlt: "Indian confectionery and sweets" },
    ],
    categories: [
      {
        name: "Fresh vegetables",
        image: "/new_images/83d4aae7-e2cb-43d1-92ae-3468a2ec88dd.webp",
        imageAlt: "Fresh vegetables catalogue image",
        pdf: pdf("Indian Vegitable (ISTS) (TGPL).pdf"),
      },
      {
        name: "Indian grocery",
        examples: "Catalogue range includes pantry staples, grains and nuts.",
        image: "/new_images/45a56ff5-dbff-4374-9b63-e0c739e3eef2.webp",
        imageAlt: "Indian grocery catalogue image",
        pdf: pdf("Indian grocery items.(ISTS) ( TGPL).pdf"),
      },
      {
        name: "Spices & masala",
        image: "/new_images/acda29fc-382d-4209-940f-7952abd79b23.webp",
        imageAlt: "Indian spices catalogue image",
        pdf: pdf("Indian spices (ISTS)TGPL).pdf"),
      },
      {
        name: "Confectionery",
        image: "/new_images/a6045a21-3f96-4723-8f33-d98335becc28.webp",
        imageAlt: "Confectionery catalogue image",
        pdf: pdf("confectionery (ISTS) (TGPL).pdf"),
      },
      {
        name: "Buffalo halal offal",
        examples: "Tricord Global's supplied company profile is an export catalogue for buffalo halal offal.",
        image: "/new_images/2df27913-a867-46eb-a7d3-f4c41682a693.webp",
        imageAlt: "Buffalo offal export catalogue image",
        pdf: pdf("TRICORD GLOBAL PRIVATE LIMITED (1).pdf"),
      },
    ],
  },
  {
    slug: "industrial-materials",
    name: "Industrial Materials",
    summary:
      "Industrial chemicals, minerals, wood products and recyclable materials presented for specification-led sourcing.",
    image: "/new_images/794892ba-bbf2-445b-9670-3ae9eb64b601.webp",
    imageAlt: "Industrial chemical products",
    gallery: [
      { image: "/new_images/794892ba-bbf2-445b-9670-3ae9eb64b601.webp", imageAlt: "Bulk industrial chemical storage and handling" },
      { image: "/new_images/72fa8136-dcc5-4cd5-89c1-abda7283c90f.webp", imageAlt: "Minerals and metal stock in an industrial yard" },
      { image: "/new_images/d26922fb-f9da-45c0-aa12-43629083628f.webp", imageAlt: "Wood products and timber stock" },
      { image: "/new_images/d6a19c4e-d170-47cc-b7f7-796f7a7e8321.webp", imageAlt: "Recyclable materials prepared for shipment" },
    ],
    categories: [
      {
        name: "Industrial chemicals",
        examples:
          "Scanned catalogue examples: soda ash at min. 99.2% purity and hydrochloric acid at 33–35%; pictured pack options include bags, carboys, drums and IBCs. Confirm the current specification.",
        image: "/new_images/Caustic Soda Flakes and Pearls.png",
        imageAlt: "Industrial chemicals catalogue image",
        pdf: pdf("CHEMICALS (ISTS) (TGPL).pdf"),
      },
      {
        name: "Minerals & metals",
        image: "/new_images/72fa8136-dcc5-4cd5-89c1-abda7283c90f.webp",
        imageAlt: "Minerals and metals catalogue image",
        pdf: pdf("Indian Minerals Export (ISTS) (THPL).pdf"),
      },
      {
        name: "Wood products",
        image: "/new_images/d26922fb-f9da-45c0-aa12-43629083628f.webp",
        imageAlt: "Wood products catalogue image",
        pdf: pdf("ALL TYPES WOOD (ISTS) (TGPL).pdf"),
      },
      {
        name: "Scrap & recycling",
        image: "/new_images/d6a19c4e-d170-47cc-b7f7-796f7a7e8321.webp",
        imageAlt: "Scrap and recycling catalogue image",
        pdf: pdf("SCRAP (ISTS ) (TGPL).pdf"),
      },
    ],
  },
  {
    slug: "automotive-machinery",
    name: "Automotive Components",
    summary: "Automotive components and service parts for buyers sourcing practical, specification-led ranges.",
    image: "/new_images/9fd33760-64a4-4026-a975-783f1902131f.webp",
    imageAlt: "Automotive components",
    gallery: [
      { image: "/new_images/9fd33760-64a4-4026-a975-783f1902131f.webp", imageAlt: "Automotive components and service parts" },
      { image: "/new_images/d1701d67-7beb-4874-a4db-f707a27276b7.webp", imageAlt: "Machined automotive components in a workshop" },
      { image: "/new_images/e611851c-42aa-4367-af53-d7cc2a7f927d.webp", imageAlt: "Machined industrial components on a workbench" },
    ],
    categories: [
      {
        name: "Automotive parts",
        image: "/new_images/9fd33760-64a4-4026-a975-783f1902131f.webp",
        imageAlt: "Automotive parts catalogue image",
        pdf: pdf("Indian automobiles, Parts (ISTS) (TGPL).pdf"),
      },
    ],
  },
  {
    slug: "healthcare-wellness",
    name: "Healthcare & Wellness",
    summary:
      "Medical supplies, diagnostic equipment and organic-herbal ranges presented for careful buyer review.",
    image: "/new_images/33e85d8c-83bd-4208-8950-e1c298d1ee1d.webp",
    imageAlt: "Healthcare products catalogue image",
    gallery: [
      { image: "/new_images/33e85d8c-83bd-4208-8950-e1c298d1ee1d.webp", imageAlt: "Medical and healthcare supplies" },
      { image: "/new_images/diagnostic_equipment_1x1.jpg", imageAlt: "Diagnostic equipment for clinical use" },
      { image: "/new_images/5373ac01-fd99-4142-adae-5a57ea250508.webp", imageAlt: "Organic herbal products and botanicals" },
    ],
    categories: [
      {
        name: "Medical & healthcare products",
        image: "/new_images/diagnostic_equipment_1x1.jpg",
        imageAlt: "Medical and healthcare catalogue image",
        pdf: pdf("Indian medical solution (ISTS) (TGPL).pdf"),
      },
      {
        name: "Organic & herbal products",
        image: "/new_images/5373ac01-fd99-4142-adae-5a57ea250508.webp",
        imageAlt: "Organic and herbal products catalogue image",
        pdf: pdf("ORGANIC HERBAL PRODUCT (ISTS) (TGPL).pdf"),
      },
    ],
  },
  {
    slug: "home-lifestyle",
    name: "Home & Lifestyle",
    summary:
      "Glassware, crockery and artificial jewellery for hospitality, retail and lifestyle sourcing.",
    image: "/new_images/3d761035-b709-4a15-a2d1-e85fd690e33c.webp",
    imageAlt: "Glassware products",
    gallery: [
      { image: "/new_images/3d761035-b709-4a15-a2d1-e85fd690e33c.webp", imageAlt: "Glassware and tabletop products" },
      { image: "/new_images/db5faa5a-9043-471d-bdae-86f5f72b4da9.webp", imageAlt: "Crockery and ceramic tableware" },
      { image: "/new_images/d1f6505c-de04-40f1-b15e-c891be3f143d.webp", imageAlt: "Artificial jewellery and accessories" },
      { image: "/new_images/crystal_vase_1x1.jpg", imageAlt: "Crystal vase for home and lifestyle" },
    ],
    categories: [
      {
        name: "Glassware",
        image: "/new_images/3d761035-b709-4a15-a2d1-e85fd690e33c.webp",
        imageAlt: "Glassware catalogue image",
        pdf: pdf("Glassware (ISTS) (TGPL).pdf"),
      },
      {
        name: "Crockery",
        image: "/new_images/db5faa5a-9043-471d-bdae-86f5f72b4da9.webp",
        imageAlt: "Crockery catalogue image",
        pdf: pdf("CROCKERY (ISTS) ( TGPL).pdf"),
      },
      {
        name: "Artificial jewellery",
        image: "/new_images/d1f6505c-de04-40f1-b15e-c891be3f143d.webp",
        imageAlt: "Artificial jewellery catalogue image",
        pdf: pdf("artificial jewellery (ISTS) (TGPL).pdf"),
      },
    ],
  },
];
