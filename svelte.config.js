import adapter from "@sveltejs/adapter-node";
/** Node adapter: `npm run build` → `node build` serves pages + form actions. */
export default { kit: { adapter: adapter() } };
