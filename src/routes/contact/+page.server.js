/**
 * Contact form action (works without JavaScript — progressive enhancement).
 * Validates fields, honeypot, stores the enquiry and returns a success message.
 */
import { fail } from "@sveltejs/kit";
import { saveMessage } from "$lib/server/store.js";
import { validateContact, thanks } from "$lib/contact.js";

export const actions = {
  default: async ({ request }) => {
    const f = Object.fromEntries(await request.formData());
    if (f.website) return { success: true, message: "Thanks!" };
    const { values, errors } = validateContact(f);
    if (Object.keys(errors).length) return fail(422, { errors, values });
    await saveMessage(values);
    return { success: true, message: thanks(values.name) };
  },
};
