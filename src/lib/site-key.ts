/**
 * Identity of a website for de-duplication and matching: host without `www.`
 * plus path without trailing slashes, lower-cased. `https://www.a.net/` and
 * `http://a.net` are the same site; `a.net/en` is a different one.
 */
export const siteKey = (url: string | URL): string => {
  const { hostname, pathname } = typeof url === "string" ? new URL(url) : url;
  return `${hostname.replace(/^www\./, "")}${pathname.replace(/\/+$/, "")}`.toLowerCase();
};
