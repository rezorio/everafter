import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EventCard } from "@/components/EventCard";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { InquiryCallout } from "@/components/InquiryCallout";
import { events } from "@/data/events";

// Every story is prerendered, so waiting for the page beats showing an empty shell first.
export const instant = false;

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  return event ? { title: event.title, description: event.summary } : {};
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const index = events.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const event = events[index];
  const next = events[(index + 1) % events.length];

  const facts = [
    ["Venue", event.venue],
    ["Guests", String(event.guests)],
    ["Theme", event.theme],
    ["When", event.when],
  ];

  return (
    <main>
      <section className="relative isolate flex min-h-[85svh] flex-col justify-end overflow-hidden bg-ink text-ivory">
        <Header overlay />
        <Image
          src={event.cover.src}
          alt={event.cover.alt}
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(orientation: portrait) 180vw, 100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/20 to-ink/50" />
        <div className="stagger settle px-5 pb-14 md:px-16">
          <p className="label">{event.category}</p>
          <h1
            style={{ "--i": 1 } as React.CSSProperties}
            className="mt-4 font-serif text-[clamp(3rem,9vw,8rem)] font-light leading-[0.95]"
          >
            {event.title}
          </h1>
        </div>
      </section>

      <section className="paper band grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-light italic leading-snug">{event.summary}</p>
          {event.story.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-xl text-lg text-stone-deep">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <dl>
            {facts.map(([term, value]) => (
              <div key={term} className="border-t border-champagne py-4">
                <dt className="label text-champagne-deep">{term}</dt>
                <dd className="num mt-1 text-lg">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-stone-deep">
            Sample story: the photos are stock, and the names, venue and suppliers are invented.
          </p>
        </div>
      </section>

      <section aria-labelledby="palette" className="paper px-5 pb-24 md:px-16 md:pb-36">
        <h2 id="palette" className="font-serif text-4xl font-light">
          The colours
        </h2>
        <ul className="mt-8 flex">
          {event.palette.map((colour) => (
            <li key={colour.name} className="min-w-0 flex-1">
              <div className="h-24 md:h-40" style={{ background: colour.hex }} />
              <p className="mt-3 pr-2 text-xs md:text-sm">{colour.name}</p>
              <p className="num pr-2 text-[0.625rem] text-stone-deep md:text-xs">{colour.hex}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Gallery" className="bg-ink px-3 py-3 md:px-6 md:py-6">
        <Gallery photos={event.gallery} />
      </section>

      <section className="paper band grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <h2 className="font-serif text-4xl font-light">Who made it happen</h2>
          <p className="mt-2 text-sm text-stone-deep">Sample supplier names.</p>
          <dl className="mt-8">
            {event.suppliers.map((supplier) => (
              <div key={supplier.role} className="flex justify-between gap-4 border-t border-champagne py-4">
                <dt className="label text-champagne-deep">{supplier.role}</dt>
                <dd className="text-right">{supplier.name}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <p className="label mb-5 text-stone-deep">Next celebration</p>
          <EventCard event={next} sizes="(min-width: 768px) 40vw, 100vw" />
        </div>
      </section>

      <InquiryCallout />
    </main>
  );
}
