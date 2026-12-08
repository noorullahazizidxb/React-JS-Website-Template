import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { cmsContentV3 } from "@/lib/cms/__fixtures__/load";
import { selectLiveProjects, type LiveProject } from "@/lib/cms/live-projects";
import { ProjectGrid } from "./Work";

const projects = selectLiveProjects(cmsContentV3);
const render = (items: LiveProject[]) => renderToStaticMarkup(<ProjectGrid projects={items} />);

describe("<ProjectGrid />", () => {
  it("renders a card for every unique CMS product", () => {
    const html = render(projects);
    const hrefs = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((match) => match[1]);
    expect(projects).toHaveLength(18);
    expect(hrefs).toEqual(projects.map((p) => p.url));
  });

  it("uses the CMS cover when there is one, otherwise the product's kit icon in both themes", () => {
    const html = render(projects);
    projects.filter((p) => p.cover).forEach((p) => expect(html).toContain(`src="${p.cover}"`));
    expect(html).toContain('src="/brand/products/noor-icon-light.svg"');
    expect(html).toContain('src="/brand/products/noor-icon-dark.svg"');
  });

  it("falls back to a monogram for coverless projects outside the kit", () => {
    const html = render([{ slug: "acme", title: "Acme Rockets — Launch kit", eyebrow: "", status: "Live", summary: "S", url: "https://acme.example/", stack: [] }]);
    expect(html).toContain(">AR</span>");
    expect(html).not.toContain("/brand/products/");
  });
});
