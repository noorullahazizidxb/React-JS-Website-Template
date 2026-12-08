import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cmsContentV3 } from "./cms/__fixtures__/load";
import { selectLiveProjects } from "./cms/live-projects";
import { DESKTOP_GRID_COLUMNS, DESKTOP_GRID_ROWS, DEVMINDS_PRODUCTS, findProductByUrl, productIconSrc } from "./devminds-products";
import { jsonLd } from "../seo/site";

/** brand-kit/products.json order; update both together. */
const KIT_SLUGS = [
  "portfolio",
  "noor",
  "ourworks",
  "marketplace",
  "jobs",
  "notes",
  "budget-manager",
  "date-converter",
  "restaurant-maps",
  "ai-meta-cleaner",
  "kinetic",
  "freelanceos",
  "viralmatrix",
  "careerforge",
  "talabat",
  "calc",
];

describe("DEVMINDS_PRODUCTS", () => {
  it("matches the brand kit's 16 products in order", () => {
    expect(DEVMINDS_PRODUCTS.map((p) => p.slug)).toEqual(KIT_SLUGS);
  });

  it("has unique https URLs", () => {
    const urls = DEVMINDS_PRODUCTS.map((p) => p.url);
    expect(new Set(urls).size).toBe(urls.length);
    urls.forEach((url) => expect(new URL(url).protocol).toBe("https:"));
  });

  it("ships both theme icons for every product", () => {
    for (const { slug } of DEVMINDS_PRODUCTS) {
      for (const variant of ["light", "dark"] as const) {
        expect(existsSync(new URL(`../../public${productIconSrc(slug, variant)}`, import.meta.url)), `${slug} ${variant}`).toBe(true);
      }
    }
  });

  it("fills exactly two full desktop rows", () => {
    expect(DESKTOP_GRID_ROWS).toBe(2);
    expect(DESKTOP_GRID_COLUMNS).toBe(8);
    expect(DESKTOP_GRID_COLUMNS * DESKTOP_GRID_ROWS).toBe(DEVMINDS_PRODUCTS.length);
  });

  it("feeds the JSON-LD product list", () => {
    const list = jsonLd["@graph"].find((node) => node["@type"] === "ItemList");
    expect(list && "itemListElement" in list && list.itemListElement.map((entry) => entry.item.url)).toEqual(DEVMINDS_PRODUCTS.map((p) => p.url));
  });
});

describe("findProductByUrl", () => {
  it("ignores www. and trailing slashes, and rejects unknown or invalid URLs", () => {
    expect(findProductByUrl("https://www.notes.devminds.net")?.slug).toBe("notes");
    expect(findProductByUrl("https://devminds.net")?.slug).toBe("portfolio");
    expect(findProductByUrl("https://devminds.net/blog")).toBeUndefined();
    expect(findProductByUrl("not a url")).toBeUndefined();
  });

  it("maps every coverless CMS product to its kit icon", () => {
    const coverless = selectLiveProjects(cmsContentV3).filter((p) => !p.cover);
    expect(coverless.map((p) => findProductByUrl(p.url)?.slug)).toEqual([
      "budget-manager",
      "notes",
      "ourworks",
      "talabat",
      "portfolio",
      "date-converter",
      "restaurant-maps",
      "noor",
      "ai-meta-cleaner",
      "kinetic",
      "freelanceos",
      "viralmatrix",
      "careerforge",
      "calc",
    ]);
  });
});
