export type ProductCategory =
  | "Engine Oil"
  | "Bike Oil"
  | "Diesel"
  | "Gear Oil"
  | "Coolant"
  | "ATF";

export interface Product {
  id: string;
  name: string;
  /** Label shown in the contact form's "Product Interest" list. */
  formLabel: string;
  tagline: string;
  type: string;
  category: ProductCategory;
  grade?: string;
  colorBg: string;
  colorText: string;
  features: string[];
  suitable: string;
  specs?: { label: string; value: string }[];
  sizes?: string[];
}

// ── Coolant products ─────────────────────────────────────────────────────────
export const COOLANTS: Product[] = [
  {
    id: "green",
    name: "Green Coolant",
    formLabel: "Green Coolant (OAT)",
    tagline: "Long-life organic formula",
    type: "OAT — Organic Acid Technology",
    colorText: "text-emerald-700",
    colorBg: "bg-emerald-500",
    specs: [
      { label: "Base", value: "Ethylene Glycol" },
      { label: "Technology", value: "OAT" },
      { label: "Mix Ratio", value: "1:1 with water" },
      { label: "Protection", value: "Up to −35 °C / +120 °C" },
      { label: "Service Life", value: "Up to 5 years" },
      { label: "Pack Sizes", value: "1 L · 3 L · 5 L · 20 L" },
    ],
    features: [
      "Amine, boron & silicate free",
      "Advanced corrosion protection",
      "Long-life organic coolant",
      "For cars & commercial vehicles",
    ],
    suitable: "Passenger cars, light commercial vehicles, SUVs",
    category: "Coolant",
  },
  {
    id: "red",
    name: "Red / Pink Coolant",
    formLabel: "Red / Pink Coolant (HOAT)",
    tagline: "High-performance extended-life formula",
    type: "HOAT — Hybrid Organic Acid Technology",
    colorText: "text-red-700",
    colorBg: "bg-red-600",
    specs: [
      { label: "Base", value: "Ethylene Glycol" },
      { label: "Technology", value: "HOAT" },
      { label: "Mix Ratio", value: "1:1 with water" },
      { label: "Protection", value: "Up to −35 °C / +125 °C" },
      { label: "Service Life", value: "Up to 5 years" },
      { label: "Pack Sizes", value: "1 L · 3 L · 5 L · 20 L" },
    ],
    features: [
      "Hybrid organic acid technology",
      "Superior heat dissipation",
      "Advanced corrosion protection",
      "For all modern engine types",
    ],
    suitable: "Heavy-duty trucks, commercial fleet vehicles, diesel engines",
    category: "Coolant",
  },
  {
    id: "blue",
    name: "Blue Coolant",
    formLabel: "Blue Coolant (IAT)",
    tagline: "Premium universal protection formula",
    type: "IAT — Inorganic Additive Technology",
    colorText: "text-blue-700",
    colorBg: "bg-blue-600",
    specs: [
      { label: "Base", value: "Ethylene Glycol" },
      { label: "Technology", value: "IAT" },
      { label: "Mix Ratio", value: "1:1 with water" },
      { label: "Protection", value: "Up to −35 °C / +118 °C" },
      { label: "Service Life", value: "Up to 2 years" },
      { label: "Pack Sizes", value: "1 L · 3 L · 5 L · 20 L" },
    ],
    features: [
      "Universal compatibility",
      "Anti-freeze & anti-boil",
      "Anti-corrosion protection",
      "For older & classic engines",
    ],
    suitable: "Classic cars, older engines, motorcycles, light equipment",
    category: "Coolant",
  },
];

// ── Oil / Lubricant products ─────────────────────────────────────────────────
export const OIL_PRODUCTS: Product[] = [
  // Bike / 4T
  {
    id: "eco-4t",
    name: "ECO 4T 20W40",
    formLabel: "ECO 4T 20W40",
    tagline: "Economy mineral 4-stroke formula",
    grade: "API SL",
    category: "Bike Oil",
    type: "4-Stroke Motorcycle Oil",
    colorBg: "bg-amber-500",
    colorText: "text-amber-700",
    features: [
      "Mineral base formulation",
      "Wet clutch compatible",
      "Economy-grade protection",
      "Smooth gear shifts",
    ],
    sizes: ["900ml", "1L"],
    suitable: "Standard 4-stroke motorcycles & scooters",
  },
  {
    id: "semi-4t",
    name: "Semi Synth 4T 20W40",
    formLabel: "Semi Synth 4T 20W40",
    tagline: "Semi-synthetic 4-stroke blend",
    grade: "API SN",
    category: "Bike Oil",
    type: "4-Stroke Motorcycle Oil",
    colorBg: "bg-amber-500",
    colorText: "text-amber-700",
    features: [
      "Semi-synthetic blend",
      "Wet clutch compatible",
      "Enhanced engine protection",
      "Reduced oil consumption",
    ],
    sizes: ["900ml", "1L"],
    suitable: "Performance motorcycles & modern scooters",
  },
  // Engine Oils (passenger car)
  {
    id: "semi-5w30",
    name: "Semi Synth 5W30",
    formLabel: "Semi Synth 5W30",
    tagline: "Multi-grade semi-synthetic PCMO",
    grade: "API SN",
    category: "Engine Oil",
    type: "Passenger Car Motor Oil",
    colorBg: "bg-blue-600",
    colorText: "text-blue-700",
    features: [
      "Semi-synthetic formulation",
      "Multi-grade cold-start protection",
      "Fuel economy additive package",
      "Sludge & deposit control",
    ],
    sizes: ["1L", "3L", "3.5L", "4L", "4.5L", "5L", "50L", "210L"],
    suitable: "Petrol & light diesel passenger cars",
  },
  {
    id: "synth-5w30",
    name: "Synth 5W30",
    formLabel: "Synth 5W30",
    tagline: "Full synthetic passenger car formula",
    grade: "API SP · ACEA A5/B5",
    category: "Engine Oil",
    type: "Fully Synthetic PCMO",
    colorBg: "bg-blue-600",
    colorText: "text-blue-700",
    features: [
      "100% full synthetic base",
      "Latest API SP rating",
      "ACEA A5/B5 fuel economy spec",
      "Extended drain intervals",
    ],
    sizes: ["3L", "3.5L", "4L", "4.5L", "5L", "50L", "210L"],
    suitable: "Modern petrol & diesel cars requiring API SP or ACEA A5/B5 oils",
  },
  // Diesel / Commercial
  {
    id: "20w40-cf4",
    name: "20W40",
    formLabel: "20W40 Diesel Oil (CF-4)",
    tagline: "Wide-range diesel engine oil",
    grade: "CF-4",
    category: "Diesel",
    type: "Diesel Engine Oil",
    colorBg: "bg-orange-500",
    colorText: "text-orange-700",
    features: [
      "High-speed four-stroke diesel",
      "Soot dispersal & oxidation stability",
      "Anti-wear additive package",
      "Wide viscosity range",
    ],
    sizes: ["500ml", "1L", "3L", "5L", "7.5L", "10L", "20L", "50L", "210L"],
    suitable: "Trucks, buses, agricultural & construction equipment",
  },
  {
    id: "turbo-15w40",
    name: "Turbo 15W40",
    formLabel: "Turbo 15W40 Diesel Oil (CH-4)",
    tagline: "Turbocharged & EGR-compatible diesel oil",
    grade: "CH-4",
    category: "Diesel",
    type: "Turbocharged Diesel Oil",
    colorBg: "bg-orange-500",
    colorText: "text-orange-700",
    features: [
      "Turbocharged engine protection",
      "Soot & sludge control",
      "Anti-wear & anti-oxidation",
      "Compatible with EGR engines",
    ],
    sizes: [
      "500ml",
      "1L",
      "3L",
      "3.5L",
      "5L",
      "7.5L",
      "8.5L",
      "10L",
      "15L",
      "20L",
      "50L",
      "210L",
    ],
    suitable: "Turbocharged commercial vehicles & fleet operators",
  },
  {
    id: "15w40-ci4",
    name: "15W40",
    formLabel: "15W40 Diesel Oil (CI-4)",
    tagline: "Heavy-duty extended drain diesel oil",
    grade: "CI-4",
    category: "Diesel",
    type: "Heavy-Duty Diesel Oil",
    colorBg: "bg-orange-500",
    colorText: "text-orange-700",
    features: [
      "High-output diesel engines",
      "Compatible with EGR engines",
      "Extended drain capable",
      "Thermal & oxidation stability",
    ],
    sizes: ["7.5L", "10L", "50L", "210L"],
    suitable: "Heavy-duty trucks, mining & construction fleet",
  },
  // Gear Oils
  {
    id: "gear-90",
    name: "Gear 90",
    formLabel: "Gear 90 (GL-4)",
    tagline: "EP-rated manual gearbox oil",
    grade: "GL-4",
    category: "Gear Oil",
    type: "Manual Gearbox Oil",
    colorBg: "bg-slate-600",
    colorText: "text-slate-700",
    features: [
      "EP additive package",
      "Anti-wear protection",
      "Smooth gear engagement",
      "Corrosion & rust inhibition",
    ],
    sizes: ["500ml", "1L", "5L", "10L", "20L", "50L", "210L"],
    suitable: "Manual gearboxes, axles & transfer cases",
  },
  {
    id: "gear-140",
    name: "Gear 140",
    formLabel: "Gear 140 (GL-4)",
    tagline: "High-viscosity heavy gear oil",
    grade: "GL-4",
    category: "Gear Oil",
    type: "Heavy Gear Oil",
    colorBg: "bg-slate-600",
    colorText: "text-slate-700",
    features: [
      "High viscosity grade",
      "Extreme pressure protection",
      "Heavy load gear sets",
      "Thermal stability",
    ],
    sizes: ["500ml", "1L", "5L", "10L", "20L", "50L", "210L"],
    suitable: "Heavy-duty axles, industrial gearboxes & differentials",
  },
  {
    id: "gear-ep-80w90",
    name: "Gear EP 80W90",
    formLabel: "Gear EP 80W90 (GL-5)",
    tagline: "Hypoid & limited-slip differential oil",
    grade: "GL-5",
    category: "Gear Oil",
    type: "Extreme Pressure Gear Oil",
    colorBg: "bg-slate-600",
    colorText: "text-slate-700",
    features: [
      "GL-5 extreme pressure rated",
      "Hypoid differential protection",
      "Multi-grade cold-flow",
      "Anti-scoring additive",
    ],
    sizes: ["1L", "5L", "10L", "20L", "50L", "210L"],
    suitable: "Hypoid differentials, limited-slip axles",
  },
  {
    id: "gear-320",
    name: "Gear 320",
    formLabel: "Gear 320 Industrial",
    tagline: "Long-drain industrial enclosed gear oil",
    grade: "Industrial",
    category: "Gear Oil",
    type: "Industrial Gear Oil",
    colorBg: "bg-slate-600",
    colorText: "text-slate-700",
    features: [
      "Enclosed industrial gear systems",
      "Oxidation resistant",
      "Long drain interval formulation",
      "Anti-foam & anti-rust",
    ],
    sizes: ["210L"],
    suitable: "Industrial enclosed gear drives & reducers",
  },
  // ATF
  {
    id: "atf-tq",
    name: "ATF",
    formLabel: "ATF (TQ)",
    tagline: "Multi-vehicle automatic transmission fluid",
    grade: "TQ",
    category: "ATF",
    type: "Automatic Transmission Fluid",
    colorBg: "bg-violet-600",
    colorText: "text-violet-700",
    features: [
      "Automatic transmissions",
      "Power steering compatible",
      "Anti-shudder properties",
      "Oxidation & wear protection",
    ],
    sizes: ["500ml", "1L", "5L", "10L", "15L", "20L", "50L", "210L"],
    suitable: "Automatic gearboxes, power steering systems",
  },
];

export const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Engine Oil",
  "Bike Oil",
  "Diesel",
  "Gear Oil",
  "Coolant",
  "ATF",
];
