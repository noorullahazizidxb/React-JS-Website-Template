import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DEVMINDS_PRODUCTS } from "@/lib/devminds-products";
import { DevmindsProducts } from "./DevmindsProducts";

const html = renderToStaticMarkup(<DevmindsProducts current="ourworks" />);
const tiles = [...html.matchAll(/<a class="dmp-tile"([^>]*)>/g)].map((match) => match[1]);

describe("<DevmindsProducts />", () => {
  it("renders one tile per product, in list order", () => {
    const hrefs = tiles.map((attrs) => attrs.match(/href="([^"]+)"/)?.[1]);
    expect(hrefs).toEqual(DEVMINDS_PRODUCTS.map((p) => p.url));
  });

  it("lays the grid out as 8 columns × 2 rows on desktop", () => {
    expect(html).toContain("--dmp-columns:8;--dmp-rows:2");
  });

  it("marks the current app instead of removing it, and opens the others in a new tab", () => {
    const current = tiles.filter((attrs) => attrs.includes('aria-current="page"'));
    expect(current).toHaveLength(1);
    expect(current[0]).toContain('href="https://ourworks.devminds.net/"');
    expect(current[0]).not.toContain("target=");
    expect(tiles.filter((attrs) => attrs.includes('target="_blank" rel="noopener"'))).toHaveLength(DEVMINDS_PRODUCTS.length - 1);
  });

  it("gives every icon explicit dimensions and lazy loading", () => {
    const icons = [...html.matchAll(/<img [^>]*>/g)].map((match) => match[0]);
    expect(icons).toHaveLength(DEVMINDS_PRODUCTS.length * 2);
    icons.forEach((img) => expect(img).toMatch(/width="[\d.]+" height="32" loading="lazy" decoding="async"/));
  });
});
