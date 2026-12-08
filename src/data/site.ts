// Sample contact details: this is a portfolio site, so none of these reach anyone.
export const site = {
  name: "EverAfter",
  area: "Metro Manila, Tagaytay and destination events",
  email: "hello@everafter.example",
  instagram: "@everafter.sample",
  messenger: "EverAfter (sample)",
};

// [label, href], used by the header and the footer
export const nav = [
  ["Events", "/events"],
  ["Packages", "/packages"],
  ["Inquire", "/inquire"],
] as const;

// [name, what we do], used by the home page and (names only) the footer
export const services = [
  ["Weddings", "Church, garden or beach. Suppliers, timeline, rehearsal and the day itself."],
  ["Debuts", "The eighteen roses and candles, paced so she still gets to enjoy her night."],
  ["Corporate", "Anniversaries, launches and awards nights, with one run sheet your team can read."],
  ["Milestone birthdays", "Sixtieths, fiftieths and first birthdays, including surprises that stay secret."],
] as const;
