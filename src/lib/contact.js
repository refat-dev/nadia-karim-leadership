/** Contact form rules, shared by the server action and the static (GitHub Pages) build. */
export const TYPES = ["Coaching", "Speaking", "Team workshop", "Media / press", "Other"];

/** Returns { values, errors } — errors is empty when the enquiry is valid. */
export function validateContact(f) {
  const values = { name: String(f.name ?? "").trim(), email: String(f.email ?? "").trim(), type: String(f.type ?? ""), org: String(f.org ?? "").trim(), message: String(f.message ?? "").trim() };
  const errors = {};
  if (values.name.length < 2) errors.name = "Please tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Please enter a valid email.";
  if (!TYPES.includes(values.type)) errors.type = "Please choose what you're interested in.";
  if (values.message.length < 15) errors.message = "A few more words, please (15+ characters).";
  return { values, errors };
}

export const thanks = (name) => `Thank you, ${name.split(" ")[0]}. I personally read every message and will reply within two working days.`;
