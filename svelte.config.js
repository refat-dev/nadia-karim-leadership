import nodeAdapter from "@sveltejs/adapter-node";
import staticAdapter from "@sveltejs/adapter-static";

/**
 * Default: Node adapter — `npm run build` → `node build` serves pages + form actions.
 * PAGES_BASE (set by `npm run build:pages`): fully prerendered static site for
 * GitHub Pages under /<repo>/ (the contact form then runs in demo mode).
 */
const pages = process.env.PAGES_BASE;
export default {
  kit: pages
    ? {
        adapter: staticAdapter({ pages: "build", assets: "build", fallback: "404.html", strict: false }),
        paths: { base: pages, relative: false },
        prerender: { entries: ["*"], handleHttpError: "warn", handleMissingId: "ignore" },
      }
    : { adapter: nodeAdapter() },
};
