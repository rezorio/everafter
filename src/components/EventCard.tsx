import Image from "next/image";
import Link from "next/link";
import type { EventStory } from "@/data/events";

export function EventCard({
  event,
  heading: Heading = "h2",
  aspect = "aspect-[3/2]",
  sizes = "(min-width: 768px) 45vw, 100vw",
  dark = false,
  eager = false,
}: {
  event: EventStory;
  heading?: "h2" | "h3";
  aspect?: string;
  sizes?: string;
  dark?: boolean;
  eager?: boolean;
}) {
  const muted = dark ? "text-stone" : "text-stone-deep";
  return (
    <Link href={`/events/${event.slug}`} className="group press block h-full">
      <div className={`overflow-hidden ${aspect}`}>
        <Image
          src={event.cover.src}
          alt={event.cover.alt}
          placeholder="blur"
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <p className={`label mt-5 ${dark ? "text-champagne" : "text-champagne-deep"}`}>{event.category}</p>
      <Heading className="mt-2 font-serif text-3xl font-light md:text-4xl">{event.title}</Heading>
      <p className={`mt-2 max-w-md ${muted}`}>{event.summary}</p>
    </Link>
  );
}
