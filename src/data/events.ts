// Styled sample stories. The photos are stock (see public/photos/CREDITS.md) and every
// name, venue and supplier is invented. Pages showing these must say they are samples.
import type { StaticImageData } from "next/image";

import beach1 from "../../public/photos/beach-1.jpg";
import beach2 from "../../public/photos/beach-2.jpg";
import beach3 from "../../public/photos/beach-3.jpg";
import beach4 from "../../public/photos/beach-4.jpg";
import beach5 from "../../public/photos/beach-5.jpg";
import beach6 from "../../public/photos/beach-6.jpg";
import beachCover from "../../public/photos/beach-cover.jpg";
import birthday1 from "../../public/photos/birthday-1.jpg";
import birthday2 from "../../public/photos/birthday-2.jpg";
import birthday3 from "../../public/photos/birthday-3.jpg";
import birthday4 from "../../public/photos/birthday-4.jpg";
import birthday5 from "../../public/photos/birthday-5.jpg";
import birthday6 from "../../public/photos/birthday-6.jpg";
import birthdayCover from "../../public/photos/birthday-cover.jpg";
import debut1 from "../../public/photos/debut-1.jpg";
import debut2 from "../../public/photos/debut-2.jpg";
import debut3 from "../../public/photos/debut-3.jpg";
import debut4 from "../../public/photos/debut-4.jpg";
import debut5 from "../../public/photos/debut-5.jpg";
import debut6 from "../../public/photos/debut-6.jpg";
import debutCover from "../../public/photos/debut-cover.jpg";
import gala1 from "../../public/photos/gala-1.jpg";
import gala2 from "../../public/photos/gala-2.jpg";
import gala3 from "../../public/photos/gala-3.jpg";
import gala4 from "../../public/photos/gala-4.jpg";
import gala5 from "../../public/photos/gala-5.jpg";
import gala6 from "../../public/photos/gala-6.jpg";
import galaCover from "../../public/photos/gala-cover.jpg";
import garden1 from "../../public/photos/garden-1.jpg";
import garden2 from "../../public/photos/garden-2.jpg";
import garden3 from "../../public/photos/garden-3.jpg";
import garden4 from "../../public/photos/garden-4.jpg";
import garden5 from "../../public/photos/garden-5.jpg";
import garden6 from "../../public/photos/garden-6.jpg";
import gardenCover from "../../public/photos/garden-cover.jpg";

export const categories = ["Weddings", "Debuts", "Corporate", "Birthdays"] as const;

type Photo = { src: StaticImageData; alt: string };

export type EventStory = {
  slug: string;
  title: string;
  category: (typeof categories)[number];
  when: string;
  venue: string;
  guests: number;
  theme: string;
  summary: string;
  story: string[];
  palette: { name: string; hex: string }[]; // sampled from this event's photos
  cover: Photo;
  gallery: Photo[];
  suppliers: { role: string; name: string }[];
};

export const events: EventStory[] = [
  {
    slug: "isabel-and-marco-garden-wedding",
    title: "Isabel & Marco",
    category: "Weddings",
    when: "February 2026",
    venue: "The Alder Terrace, Tagaytay",
    guests: 120,
    theme: "White garden, late afternoon",
    summary: "A ridge-top ceremony lined with white blooms, then dinner at one very long table.",
    story: [
      "Isabel wanted the aisle to look like it had always grown there. We planted it low and loose with white blooms and let the Tagaytay hills do the rest.",
      "The ceremony was timed to the light, so vows landed just as the afternoon turned gold and the wind settled. Dinner moved to one long table, with candles at every other seat and no centrepiece taller than a conversation.",
      "The couple asked for one thing on the day itself: not to be asked anything. They weren't.",
    ],
    palette: [
      { name: "Linen", hex: "#F1E8D6" },
      { name: "Oat", hex: "#C8BBAA" },
      { name: "Honey", hex: "#D0A97D" },
      { name: "Sage", hex: "#817A59" },
      { name: "Moss", hex: "#474830" },
    ],
    cover: { src: gardenCover, alt: "Garden ceremony aisle lined with white flowers, hills and clouds behind" },
    gallery: [
      { src: garden1, alt: "Floral ring arch at the end of a green aisle" },
      { src: garden2, alt: "Bride seen from behind, her long veil against tall green trees" },
      { src: garden3, alt: "Long reception table with pastel flowers and lit candles" },
      { src: garden4, alt: "Round table set with white linen, taper candles and a low arrangement" },
      { src: garden5, alt: "Close view of cream and blush roses with two rings" },
      { src: garden6, alt: "Tall columns of white flowers beside soft drapes" },
    ],
    suppliers: [
      { role: "Florals", name: "Sampaguita Row" },
      { role: "Catering", name: "Hapag at Hardin" },
      { role: "Photography", name: "Liwanag Studio" },
      { role: "Lights and sound", name: "Northridge Audio" },
      { role: "Cake", name: "Butter & Fern" },
    ],
  },
  {
    slug: "camille-and-joaquin-beach-wedding",
    title: "Camille & Joaquin",
    category: "Weddings",
    when: "April 2026",
    venue: "Salt Reed Cove, Batangas",
    guests: 80,
    theme: "Wildflowers by the water",
    summary: "Bentwood chairs on warm sand, parasols for the heat and flowers that looked washed ashore.",
    story: [
      "April on the coast is beautiful and very hot. The plan started there: a late ceremony, parasols along the aisle and cold calamansi water waiting at every row.",
      "Instead of a tall arch that would fight the wind, the florals sat low in wide, wild drifts, so nothing blocked the sea and nothing toppled.",
      "When the tide came in earlier than the chart promised, we had already moved the aisle two metres up the beach.",
    ],
    palette: [
      { name: "Shell", hex: "#E8DACF" },
      { name: "Sand", hex: "#D8B695" },
      { name: "Sea glass", hex: "#A6CEEB" },
      { name: "Driftwood", hex: "#A59B8A" },
      { name: "Narra", hex: "#635645" },
    ],
    cover: { src: beachCover, alt: "Rows of wooden chairs on the sand facing a deep blue sea" },
    gallery: [
      { src: beach1, alt: "Signing table under a fringed parasol, surrounded by wildflowers" },
      { src: beach2, alt: "Wide view of parasols and flower beds along the shore" },
      { src: beach3, alt: "Half circle of blooms framing the altar with surf behind" },
      { src: beach4, alt: "Low flower islands on the sand before pale waves" },
      { src: beach5, alt: "Draped bamboo arch with greenery on a quiet beach" },
      { src: beach6, alt: "Welcome table under a white parasol, banked with pink and peach flowers" },
    ],
    suppliers: [
      { role: "Florals", name: "Dagat & Petal" },
      { role: "Catering", name: "Kusina ni Lorna" },
      { role: "Photography", name: "Alon Films" },
      { role: "Rentals", name: "Coastline Events Hire" },
      { role: "Host", name: "Miko Santos" },
    ],
  },
  {
    slug: "sofia-at-eighteen",
    title: "Sofia at eighteen",
    category: "Debuts",
    when: "June 2026",
    venue: "The Marigold Rooms, Makati",
    guests: 150,
    theme: "Blush and rose gold",
    summary: "A debut that felt grown up: pearls, gold chargers and eighteen roses done without a stiff programme.",
    story: [
      "Sofia's brief was short: pink, but not a children's party. We built the room around dusty blush, brushed gold and strands of pearls.",
      "Her parents wanted the eighteen roses and eighteen candles. She wanted to dance with her friends. We wove the traditions between courses, so neither had to wait for the other.",
      "Cocktails opened in the courtyard while the ballroom was turned, and the first guests walked into a room already lit.",
    ],
    palette: [
      { name: "Powder", hex: "#E4DAD0" },
      { name: "Blush", hex: "#DAC2B3" },
      { name: "Coral rose", hex: "#E09E89" },
      { name: "Rose gold", hex: "#BD785A" },
      { name: "Cocoa", hex: "#7F4C2D" },
    ],
    cover: { src: debutCover, alt: "Long table with blush napkins, gold cutlery and small bud vases" },
    gallery: [
      { src: debut1, alt: "Sweets table with a rose gold curtain, heart balloon and pink hydrangeas" },
      { src: debut2, alt: "Guest table with beaded rose gold chargers" },
      { src: debut3, alt: "Place setting with a floral charger and a knotted blush napkin" },
      { src: debut4, alt: "Cluster of pink and gold balloons" },
      { src: debut5, alt: "Dessert stand with a lily, draped in strands of pearls" },
      { src: debut6, alt: "Courtyard tables with gold chairs ready for cocktails" },
    ],
    suppliers: [
      { role: "Styling", name: "Rosas Studio" },
      { role: "Catering", name: "Silver Ladle Kitchen" },
      { role: "Photography", name: "Mira Reyes Photo" },
      { role: "Gown", name: "Atelier Dalisay" },
      { role: "Dessert table", name: "Sweet Hour" },
    ],
  },
  {
    slug: "tanaw-digital-tenth-year-dinner",
    title: "Tanaw Digital turns ten",
    category: "Corporate",
    when: "October 2026",
    venue: "Foundry Hall, Taguig",
    guests: 180,
    theme: "Black linen and amber light",
    summary: "An anniversary dinner people stayed for: warm light, short speeches and a room that sounded good.",
    story: [
      "The HR team's worry was a familiar one: a company dinner that feels like another meeting. So the stage went to the side and the tables took the middle.",
      "Black linen, amber glass and low florals kept the room warm against the timber walls. Awards ran in three short rounds between courses, each under eight minutes.",
      "One run sheet, one point of contact and a supplier list the finance team could read in a minute.",
    ],
    palette: [
      { name: "Champagne", hex: "#EDD3AD" },
      { name: "Brass", hex: "#B79573" },
      { name: "Amber", hex: "#AF703D" },
      { name: "Walnut", hex: "#583F2B" },
      { name: "Black linen", hex: "#1A110C" },
    ],
    cover: { src: galaCover, alt: "Timber-walled hall with round black tables and globe pendant lamps" },
    gallery: [
      { src: gala1, alt: "Numbered table with black napkins, glassware and sea green plates" },
      { src: gala2, alt: "Dinner table with a low pink arrangement against the night windows" },
      { src: gala3, alt: "Guests seated at dinner beneath a mirror ball" },
      { src: gala4, alt: "Wine glass and cut tumbler catching candlelight" },
      { src: gala5, alt: "Long table layered with candles and white plumes" },
      { src: gala6, alt: "Crystal chandelier under a glowing round ceiling" },
    ],
    suppliers: [
      { role: "Catering", name: "Mesa Collective" },
      { role: "Lights and sound", name: "Brightline Production" },
      { role: "Photography", name: "Kanto Creative" },
      { role: "Florals", name: "Amber Stem" },
      { role: "Host", name: "Dana Cruz" },
    ],
  },
  {
    slug: "teresa-at-sixty",
    title: "Teresa at sixty",
    category: "Birthdays",
    when: "November 2026",
    venue: "The Glass Fern Garden, Antipolo",
    guests: 45,
    theme: "Candlelit garden supper",
    summary: "Forty-five people, one garden and a supper that ran happily past midnight.",
    story: [
      "Her children wanted a surprise. Teresa does not like surprises. We agreed she would know the date and nothing else.",
      "Tables went under the trees with candelabra, a chandelier hung from a branch and herbs from her own kitchen tucked into the arrangements.",
      "The menu was her mother's recipes, cooked by a caterer who asked very good questions.",
    ],
    palette: [
      { name: "Candle", hex: "#EEDCCC" },
      { name: "Parchment", hex: "#D1B79C" },
      { name: "Marigold", hex: "#A37E52" },
      { name: "Fern", hex: "#4E4D42" },
      { name: "Night garden", hex: "#2B2C21" },
    ],
    cover: { src: birthdayCover, alt: "Long wooden table with tall taper candles on a lit porch" },
    gallery: [
      { src: birthday1, alt: "Garden table beneath a chandelier hung among the leaves" },
      { src: birthday2, alt: "Silver candelabra with white hydrangeas on a wooden table" },
      { src: birthday3, alt: "Table runner of leaves with candles, bottles and amber glasses" },
      { src: birthday4, alt: "String lights glowing through the greenery" },
      { src: birthday5, alt: "Amber votives and taper candles on gauze linen" },
      { src: birthday6, alt: "Nasturtium leaves and orange blooms beside a green candle" },
    ],
    suppliers: [
      { role: "Catering", name: "Lutong Bahay ni Nena" },
      { role: "Florals", name: "Hardin Edit" },
      { role: "Lights", name: "Lantern & Co." },
      { role: "Music", name: "The Porch Trio" },
      { role: "Photography", name: "Liwanag Studio" },
    ],
  },
];
