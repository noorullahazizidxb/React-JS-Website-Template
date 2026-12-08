import { readFileSync } from "node:fs";

/** Trimmed snapshot of `GET /cms/api/public/content?version=v3` (2026-12-08): 20 rows, 18 unique sites. */
export const cmsContentV3: unknown = JSON.parse(readFileSync(new URL("./cms-content-v3.json", import.meta.url), "utf8"));
