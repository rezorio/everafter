// Sample pricing for the portfolio site. Also used by /packages (step 5).
export const packages = [
  {
    name: "Day-of coordination",
    from: 35000,
    line: "You planned it. We run it, so you never check your phone.",
  },
  {
    name: "Partial planning",
    from: 75000,
    line: "You have a venue and a date. We find the rest and hold it together.",
  },
  {
    name: "Full planning",
    from: 150000,
    line: "From the first venue visit to the last guest going home.",
  },
];

// one boolean per tier, in the order of `packages`
export const inclusions: [string, boolean, boolean, boolean][] = [
  ["Lead coordinator on the day", true, true, true],
  ["Run sheet and supplier briefing", true, true, true],
  ["Rehearsal", true, true, true],
  ["Supplier shortlist and booking", false, true, true],
  ["Budget tracker and payment schedule", false, true, true],
  ["Styling concept and moodboard", false, true, true],
  ["Venue search and site visits", false, false, true],
  ["Guest list, RSVPs and seating", false, false, true],
  ["Unlimited planning meetings", false, false, true],
];

// "Your 12 months to the big day"
export const milestones = [
  ["12 months", "Date and budget", "We set a budget you can live with, shortlist venues and hold your date."],
  ["9 months", "The big bookings", "Caterer, photographer and church or officiant, with contracts read before you sign."],
  ["6 months", "The look", "Moodboard, palette and florals, then a styling plan that fits the room."],
  ["4 months", "Guests and details", "Invitations out, RSVPs tracked and tastings booked."],
  ["2 months", "The run sheet", "Every minute of the day written down and agreed with each supplier."],
  ["1 week", "Final checks", "Headcount, payments and rehearsal. You get one page with only what you need."],
  ["The day", "You celebrate", "We arrive first, leave last and handle whatever the day throws at us."],
];

export const peso =(amount: number) => `₱${amount.toLocaleString("en-PH")}`;
