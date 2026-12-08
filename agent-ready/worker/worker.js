// Cloudflare Worker that sits in front of abby-and-company.com.
// Fixes: real 404s (4), sitemap/robots/llms.txt served as files (2, 3, 7, 8, 10),
// Markdown for Accept: text/markdown (9), /terms page (6).
import robots from "../public/robots.txt";
import sitemap from "../public/sitemap.xml";
import llms from "../public/llms.txt";
import homeMd from "../public/index.md";
import terms from "../public/terms.html";

// Every page that really exists on the site. Anything else gets a 404.
// Keep in sync with sitemap.xml.
const PAGES = new Set(["/", "/about", "/contact", "/terms"]);

const STATIC = {
  "/robots.txt": [robots, "text/plain; charset=utf-8"],
  "/sitemap.xml": [sitemap, "application/xml; charset=utf-8"],
  "/llms.txt": [llms, "text/plain; charset=utf-8"],
  "/index.md": [homeMd, "text/markdown; charset=utf-8"],
  "/terms": [terms, "text/html; charset=utf-8"],
};

// Paths the site builder needs for its own assets and scripts.
const PASSTHROUGH = [/^\/_/, /^\/assets\//, /^\/static\//, /\.(css|js|mjs|png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|mp4|webm|json|map)$/i];

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : "/";

    if (STATIC[path]) {
      const [body, type] = STATIC[path];
      return new Response(body, { headers: { "content-type": type, "vary": "accept" } });
    }

    const accept = request.headers.get("accept") || "";
    if (path === "/" && /text\/markdown/i.test(accept)) {
      return new Response(homeMd, {
        headers: { "content-type": "text/markdown; charset=utf-8", "vary": "accept" },
      });
    }

    // No MCP server yet, so /.well-known/mcp/* must be a real 404, not the builder's catch-all page.
    if (path.startsWith("/.well-known/mcp/")) return notFound();

    if (PAGES.has(path) || PASSTHROUGH.some((re) => re.test(path))) {
      const res = await fetch(request);
      if (path === "/") {
        const h = new Headers(res.headers);
        h.append("vary", "accept");
        h.append("link", '</index.md>; rel="alternate"; type="text/markdown"');
        return new Response(res.body, { status: res.status, headers: h });
      }
      return res;
    }

    return notFound();
  },
};

function notFound() {
    return new Response(
      "<!DOCTYPE html><title>Page not found</title><h1>Page not found</h1><p><a href=\"/\">Go to the homepage</a></p>",
      { status: 404, headers: { "content-type": "text/html; charset=utf-8" } }
    );
}
