/** Server-only JSON store for contact enquiries. */
import { promises as fs } from "node:fs";
import path from "node:path";
let q = Promise.resolve();
export function saveMessage(rec) {
  const file = path.resolve(process.env.DATA_FILE || "./data/messages.json");
  const run = q.then(async () => {
    let list = [];
    try { list = JSON.parse(await fs.readFile(file, "utf8")); } catch {}
    list.push({ ...rec, at: new Date().toISOString() });
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(list, null, 2));
  });
  q = run.catch(() => {});
  return run;
}
