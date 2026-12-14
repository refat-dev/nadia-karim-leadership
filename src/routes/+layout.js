import { base } from "$app/paths";
/** Expose the pathname (without the deploy base path) so the layout can key page transitions and mark the active link. */
export const load = ({ url }) => ({ path: url.pathname.slice(base.length) || "/" });
// Static GitHub Pages build: prerender every page (the Node build renders on demand).
export const prerender = !!import.meta.env.VITE_PAGES;
