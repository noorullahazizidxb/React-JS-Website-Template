import { useState } from "react";
import type { LiveProject } from "@/lib/cms/live-projects";
import { findProductByUrl, ICON_HEIGHT, productIconSrc, type DevmindsProduct } from "@/lib/devminds-products";
import { monogram } from "@/lib/monogram";

const ICON_DISPLAY_HEIGHT = 44;

/** Kit icon in both theme variants; Tailwind's `dark:` picks one, so a theme switch never flashes. */
function KitIcon({ product }: { product: DevmindsProduct }) {
  const scale = ICON_DISPLAY_HEIGHT / ICON_HEIGHT;
  return (
    <>
      <img src={productIconSrc(product.slug, "light")} alt="" width={Math.round(product.iconWidths.light * scale)} height={ICON_DISPLAY_HEIGHT} loading="lazy" decoding="async" className="h-11 w-auto dark:hidden" />
      <img src={productIconSrc(product.slug, "dark")} alt="" width={Math.round(product.iconWidths.dark * scale)} height={ICON_DISPLAY_HEIGHT} loading="lazy" decoding="async" className="hidden h-11 w-auto dark:block" />
    </>
  );
}

/**
 * Cover for CMS rows without a screenshot (or whose image failed): a branded stage with the
 * product's kit icon, or a monogram when the project is not a DevMinds kit product.
 */
function FallbackCover({ project }: { project: LiveProject }) {
  const product = findProductByUrl(project.url);
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center bg-secondary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(var(--brand)/.16),transparent_65%)]" />
      <div className="grain absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
      <div className="relative grid h-24 w-24 place-items-center rounded-[1.375rem] border border-brand/15 bg-card shadow-[0_18px_40px_-20px_hsl(var(--brand)/.55)] transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transition-none">
        {product ? (
          <KitIcon product={product} />
        ) : (
          <span className="font-display text-4xl leading-none text-brand">{monogram(project.title)}</span>
        )}
      </div>
    </div>
  );
}

export function ProjectCover({ project }: { project: LiveProject }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b bg-muted">
      {project.cover && !failed ? (
        <img
          src={project.cover}
          alt=""
          loading="lazy"
          decoding="async"
          width={800}
          height={500}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
        />
      ) : (
        <FallbackCover project={project} />
      )}
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live
      </span>
    </div>
  );
}
