/**
 * Contact form action (works without JavaScript — progressive enhancement).
 * Validates fields, honeypot, stores the enquiry and returns a success message.
 */
import { fail } from "@sveltejs/kit";
import { saveMessage } from "$lib/server/store.js";

const TYPES = ["Coaching", "Speaking", "Team workshop", "Media / press", "Other"];

export const actions = {
  default: async ({ request }) => {
    const f = Object.fromEntries(await request.formData());
    if (f.website) return { success: true, message: "Thanks!" };
    const values = { name: String(f.name ?? "").trim(), email: String(f.email ?? "").trim(), type: String(f.type ?? ""), org: String(f.org ?? "").trim(), message: String(f.message ?? "").trim() };
    const errors = {};
    if (values.name.length < 2) errors.name = "Please tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Please enter a valid email.";
    if (!TYPES.includes(values.type)) errors.type = "Please choose what you're interested in.";
    if (values.message.length < 15) errors.message = "A few more words, please (15+ characters).";
    if (Object.keys(errors).length) return fail(422, { errors, values });
    await saveMessage(values);
    return { success: true, message: `Thank you, ${values.name.split(" ")[0]}. I personally read every message and will reply within two working days.` };
  },
};
