import { siteKey } from "./site-key";

/**
 * Single source of truth for the DevMinds product family, synced by hand from
 * the brand kit (`brand-kit/products.json`, same order). The footer tiles, the
 * JSON-LD product list and the Works fallback covers all read from here; it is
 * static on purpose so the footer never waits on, or fails with, the network.
 */
export type ProductSlug =
  | "portfolio"
  | "noor"
  | "ourworks"
  | "marketplace"
  | "jobs"
  | "notes"
  | "budget-manager"
  | "date-converter"
  | "restaurant-maps"
  | "ai-meta-cleaner"
  | "kinetic"
  | "freelanceos"
  | "viralmatrix"
  | "careerforge"
  | "talabat"
  | "calc";

export type IconVariant = "light" | "dark";

export interface DevmindsProduct {
  slug: ProductSlug;
  name: string;
  url: string;
  /** One-line tile descriptor. */
  descriptor: string;
  /** Longer description for structured data. */
  description: string;
  /** schema.org applicationCategory; null for sites that are not apps. */
  category: string | null;
  /** Intrinsic widths of the {slug}-icon-{variant}.svg files at ICON_HEIGHT, for width/height attributes. */
  iconWidths: Record<IconVariant, number>;
}

export const ICON_HEIGHT = 32;

export const DEVMINDS_PRODUCTS: readonly DevmindsProduct[] = [
  {
    slug: "portfolio",
    name: "DevMinds Portfolio & CMS",
    url: "https://devminds.net/",
    descriptor: "Digital product studio",
    description: "Noorullah Azizi's DevMinds portfolio (v1/v2/v3) with its headless CMS.",
    category: null,
    iconWidths: { light: 38.05, dark: 38.1 },
  },
  {
    slug: "noor",
    name: "Noor — Senior Software Engineer",
    url: "https://noor.devminds.net/",
    descriptor: "3D engineering portfolio",
    description: "Senior software engineer and system architect portfolio with 3D, case studies and motion.",
    category: null,
    iconWidths: { light: 34.02, dark: 34.0 },
  },
  {
    slug: "ourworks",
    name: "DevMinds Works",
    url: "https://ourworks.devminds.net/",
    descriptor: "Case studies & shipped work",
    description: "Showcase of DevMinds projects: web platforms, mobile apps and products.",
    category: "WebApplication",
    iconWidths: { light: 28.67, dark: 26.58 },
  },
  {
    slug: "marketplace",
    name: "DevMinds Marketplace",
    url: "https://marketplace.devminds.net/",
    descriptor: "Buy, sell & rent online",
    description: "Buy, sell and rent across Afghanistan with moderated listings, search and notifications.",
    category: "ShoppingApplication",
    iconWidths: { light: 29.5, dark: 29.44 },
  },
  {
    slug: "jobs",
    name: "DevMinds Jobs",
    url: "https://jobs.devminds.net/",
    descriptor: "Jobs, companies & hiring",
    description: "Kaaryabi jobs platform: search jobs, explore companies and hire professional services.",
    category: "BusinessApplication",
    iconWidths: { light: 38.51, dark: 38.49 },
  },
  {
    slug: "notes",
    name: "DevMinds Notes",
    url: "https://notes.devminds.net/",
    descriptor: "Free note-taking app",
    description: "Free online note taking with rich text, tags, favorites, instant search and sync.",
    category: "ProductivityApplication",
    iconWidths: { light: 35.91, dark: 35.88 },
  },
  {
    slug: "budget-manager",
    name: "DevMinds Budget App",
    url: "https://budget-manager.devminds.net/",
    descriptor: "Budget planning & tracking",
    description: "Free budget planner: allocate a budget across categories, log expenses and track utilization.",
    category: "FinanceApplication",
    iconWidths: { light: 28.67, dark: 26.58 },
  },
  {
    slug: "date-converter",
    name: "DevMinds Date Converter",
    url: "https://date-converter.devminds.net/",
    descriptor: "Every calendar, one moment.",
    description: "Convert between Gregorian, Solar Hijri, Islamic Hijri and Chinese lunar calendars.",
    category: "UtilitiesApplication",
    iconWidths: { light: 32.0, dark: 32.0 },
  },
  {
    slug: "restaurant-maps",
    name: "Restaurant Maps",
    url: "https://resturant-maps.devminds.net/",
    descriptor: "Find restaurants on a map",
    description: "Discover restaurants, menus and services nearby with reviews and Google Maps directions.",
    category: "TravelApplication",
    iconWidths: { light: 25.52, dark: 25.58 },
  },
  {
    slug: "ai-meta-cleaner",
    name: "AI Meta Cleaner",
    url: "https://ai-meta-cleaner.devminds.net/",
    descriptor: "Image metadata scrubber",
    description: "100% client-side inspector and remover for EXIF, XMP, IPTC, C2PA and AI prompt metadata.",
    category: "SecurityApplication",
    iconWidths: { light: 32.07, dark: 32.07 },
  },
  {
    slug: "kinetic",
    name: "KineticAI",
    url: "https://kinetic.devminds.net/",
    descriptor: "AI fitness & form coach",
    description: "AI fitness coach: workout split generator, multimodal meal scans and real-time form coaching.",
    category: "HealthApplication",
    iconWidths: { light: 28.1, dark: 28.13 },
  },
  {
    slug: "freelanceos",
    name: "FreelanceOS",
    url: "https://freelanceos.devminds.net/",
    descriptor: "Contracts, receipts & scope",
    description: "AI freelancer workspace: contract generator, receipt OCR and scope-creep shield.",
    category: "BusinessApplication",
    iconWidths: { light: 25.36, dark: 25.43 },
  },
  {
    slug: "viralmatrix",
    name: "ViralMatrix AI",
    url: "https://viralmatrix.devminds.net/",
    descriptor: "Videos to vertical shorts",
    description: "Turn long-form videos into viral hooks, threads and 9:16 vertical shorts.",
    category: "MultimediaApplication",
    iconWidths: { light: 32.32, dark: 32.32 },
  },
  {
    slug: "careerforge",
    name: "CareerForge AI",
    url: "https://careerforge.devminds.net/",
    descriptor: "AI resume builder",
    description: "Executive resume builder with ATS keyword optimization and a job application copilot.",
    category: "BusinessApplication",
    iconWidths: { light: 34.23, dark: 34.15 },
  },
  {
    slug: "talabat",
    name: "Talabat Clone",
    url: "https://talabatclone.vercel.app/",
    descriptor: "Food delivery UI demo",
    description: "Food delivery UI inspired by Talabat with runtime themes, restaurants and menus.",
    category: "ShoppingApplication",
    iconWidths: { light: 39.75, dark: 40.13 },
  },
  {
    slug: "calc",
    name: "Basic Calculator",
    url: "https://calc-seven-rho.vercel.app/",
    descriptor: "Simple online calculator",
    description: "Fast, accessible basic calculator with light and dark themes.",
    category: "UtilitiesApplication",
    iconWidths: { light: 26.9, dark: 26.95 },
  },
];

/** Light icons are blue (light theme), dark icons are orange (dark theme). */
export function productIconSrc(slug: ProductSlug, variant: IconVariant): string {
  return `/brand/products/${slug}-icon-${variant}.svg`;
}

const productsBySite = new Map(DEVMINDS_PRODUCTS.map((product) => [siteKey(product.url), product]));

/** The DevMinds product deployed at `url`, if any (matched by site, so `www.` and trailing slashes don't matter). */
export function findProductByUrl(url: string): DevmindsProduct | undefined {
  try {
    return productsBySite.get(siteKey(url));
  } catch {
    return undefined;
  }
}

/** Desktop footer grid: every product in exactly two equal rows. */
export const DESKTOP_GRID_ROWS = 2;
export const DESKTOP_GRID_COLUMNS = Math.ceil(DEVMINDS_PRODUCTS.length / DESKTOP_GRID_ROWS);
