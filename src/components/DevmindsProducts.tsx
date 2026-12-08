import "./devminds-products.css";

import type { CSSProperties } from "react";
import { m } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import {
  DESKTOP_GRID_COLUMNS,
  DESKTOP_GRID_ROWS,
  DEVMINDS_PRODUCTS,
  ICON_HEIGHT,
  productIconSrc,
  type DevmindsProduct,
  type IconVariant,
  type ProductSlug,
} from "@/lib/devminds-products";

interface DevmindsProductsProps {
  /** The product this app is; its tile is marked as the current page. */
  current: ProductSlug;
}

const ICON_VARIANTS: readonly IconVariant[] = ["light", "dark"];

/** Grid shape comes from the data module so CSS and tests can't drift apart. */
type GridStyle = CSSProperties & { "--dmp-columns": number; "--dmp-rows": number };
const gridStyle: GridStyle = { "--dmp-columns": DESKTOP_GRID_COLUMNS, "--dmp-rows": DESKTOP_GRID_ROWS };

const gridStagger = stagger(0.03);

/** Both theme variants are rendered; CSS shows one per `.dark`, so switching theme never flashes or refetches. */
function ProductIcon({ product }: { product: DevmindsProduct }) {
  return (
    <span className="dmp-icon" aria-hidden>
      {ICON_VARIANTS.map((variant) => (
        <img
          key={variant}
          className={`dmp-img dmp-img--${variant}`}
          src={productIconSrc(product.slug, variant)}
          alt=""
          width={product.iconWidths[variant]}
          height={ICON_HEIGHT}
          loading="lazy"
          decoding="async"
        />
      ))}
    </span>
  );
}

function ProductTile({ product, isCurrent }: { product: DevmindsProduct; isCurrent: boolean }) {
  const content = (
    <>
      <ProductIcon product={product} />
      <span className="dmp-name">{product.name}</span>
      <span className="dmp-desc">{product.descriptor}</span>
    </>
  );
  // The current app stays in the list (stable two-row layout) but reloads in place instead of opening a new tab.
  return isCurrent ? (
    <a className="dmp-tile" href={product.url} aria-current="page">
      {content}
    </a>
  ) : (
    <a className="dmp-tile" href={product.url} target="_blank" rel="noopener">
      {content}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * "More from DevMinds": every DevMinds app in exactly two rows — an even grid on
 * desktop, a two-row horizontal scroller below 1024px.
 */
export function DevmindsProducts({ current }: DevmindsProductsProps) {
  return (
    <nav className="dmp" aria-labelledby="dmp-title">
      <h2 id="dmp-title" className="dmp-title">More from DevMinds</h2>
      <m.ul className="dmp-grid" style={gridStyle} variants={gridStagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
        {DEVMINDS_PRODUCTS.map((product) => (
          <m.li key={product.slug} className="dmp-item" variants={fadeUp}>
            <ProductTile product={product} isCurrent={product.slug === current} />
          </m.li>
        ))}
      </m.ul>
    </nav>
  );
}
