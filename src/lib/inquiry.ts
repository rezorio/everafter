// The inquiry rules, shared by the form (per step) and /api/inquire (everything).
// Keep this file import-free so `node --test` can run it directly.

export const eventTypes = ["Wedding", "Debut", "Corporate event", "Milestone birthday"];
export const venueStatuses = ["Venue is booked", "Still looking"];
export const budgets = [
  "Under ₱100,000",
  "₱100,000 to ₱250,000",
  "₱250,000 to ₱500,000",
  "₱500,000 to ₱1M",
  "Over ₱1M",
  "Not sure yet",
];
export const vibes = ["Classic", "Garden", "Modern minimal", "Rustic", "Glam", "Beach"];
export const contactMethods = ["Email", "Text", "Call"];
export const guestRange = { min: 20, max: 500, step: 10 };

export const emptyInquiry = {
  type: "",
  date: "",
  venue: "",
  guests: 100,
  budget: "",
  vibes: [] as string[],
  name: "",
  email: "",
  mobile: "",
  contact: "",
};
export type Inquiry = typeof emptyInquiry;

export const stepFields: (keyof Inquiry)[][] = [
  ["type"],
  ["date", "venue"],
  ["guests"],
  ["budget"],
  ["vibes"],
  ["name", "email", "mobile", "contact"],
];

// "today" is the planner's today, so the browser and a UTC server agree
export const todayInManila = (now = new Date()) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(now);

const isRealDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(value)) &&
  new Date(value).toISOString().startsWith(value); // rejects 2027-02-30

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

// `data` may be anything a client sends, so every check assumes the wrong type
export function validate(data: Partial<Record<keyof Inquiry, unknown>>, now = new Date()) {
  const errors: Partial<Record<keyof Inquiry, string>> = {};
  const today = todayInManila(now);
  const date = text(data.date);
  const name = text(data.name);
  const email = text(data.email);
  const picked = Array.isArray(data.vibes) ? data.vibes : [];

  if (!eventTypes.includes(text(data.type))) errors.type = "Choose the kind of event";

  if (!isRealDate(date)) errors.date = "Pick a date";
  else if (date <= today) errors.date = "Pick a future date";
  else if (Number(date.slice(0, 4)) > Number(today.slice(0, 4)) + 5) errors.date = "Pick a date within five years";

  if (!venueStatuses.includes(text(data.venue))) errors.venue = "Tell us about the venue";

  const guests = data.guests;
  if (typeof guests !== "number" || !Number.isInteger(guests) || guests < guestRange.min || guests > guestRange.max)
    errors.guests = `Choose between ${guestRange.min} and ${guestRange.max} guests`;

  if (!budgets.includes(text(data.budget))) errors.budget = "Choose a budget range";

  if (
    picked.length < 2 ||
    picked.length > 3 ||
    new Set(picked).size !== picked.length ||
    !picked.every((vibe) => vibes.includes(vibe))
  )
    errors.vibes = "Pick two or three";

  // no control characters: the name goes into an email subject
  if (name.length < 2 || name.length > 80 || /\p{Cc}/u.test(name)) errors.name = "Enter your name";
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter an email address";
  if (!/^\+?\d{10,15}$/.test(text(data.mobile).replace(/[\s().-]/g, "")))
    errors.mobile = "Enter a mobile number, like 0917 123 4567";
  if (!contactMethods.includes(text(data.contact))) errors.contact = "Choose how we should reach you";

  return errors;
}

export const longDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));

export const summarise = (data: Inquiry) =>
  `A ${data.vibes.join(" and ").toLowerCase()} ${data.type.toLowerCase()} for ~${data.guests} guests on ${longDate(data.date)}.`;
