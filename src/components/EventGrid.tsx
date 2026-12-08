"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { EventCard } from "@/components/EventCard";
import { categories, events } from "@/data/events";

const filters = ["All", ...categories] as const;

export function EventGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = filter === "All" ? events : events.filter((event) => event.category === filter);

  function choose(next: typeof filter) {
    // cards glide to their new places; without support (or with reduced motion) they just swap
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilter(next);
      return;
    }
    document.startViewTransition(() => flushSync(() => setFilter(next)));
  }

  return (
    <>
      <div role="group" aria-label="Filter events" className="flex flex-wrap gap-3">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => choose(name)}
            className="label press cursor-pointer border border-ink/30 px-5 py-3 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-ivory"
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "event" : "events"}
      </p>
      <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {shown.map((event, i) => (
          <li key={event.slug} style={{ viewTransitionName: event.slug }} className="md:even:translate-y-16">
            <EventCard event={event} eager={i < 2} />
          </li>
        ))}
      </ul>
    </>
  );
}
