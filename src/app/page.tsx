import Image from "next/image";
import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import { Header } from "@/components/Header";
import { InquiryCallout } from "@/components/InquiryCallout";
import { events } from "@/data/events";
import { packages, peso } from "@/data/packages";
import { services } from "@/data/site";
import hero1 from "../../public/photos/hero-1.jpg";
import hero2 from "../../public/photos/hero-2.jpg";
import hero3 from "../../public/photos/hero-3.jpg";
import hero4 from "../../public/photos/hero-4.jpg";
import portrait from "../../public/photos/portrait.jpg";

const slides = [
  { src: hero1, alt: "Guests on wooden chairs watching a garden ceremony" },
  { src: hero2, alt: "Ballroom lit by crystal chandeliers" },
  { src: hero3, alt: "Draped wooden arch on the beach at golden hour" },
  { src: hero4, alt: "Couple's table glowing with candles and autumn flowers" },
];

const featured = [
  "isabel-and-marco-garden-wedding",
  "sofia-at-eighteen",
  "tanaw-digital-tenth-year-dinner",
].map((slug) => events.find((event) => event.slug === slug)!);

// Sample content: invented quotes, labelled as samples on the page.
const testimonials = [
  {
    quote: "I asked what time it was exactly once all day. That is the best thing I can say about a planner.",
    who: "Isabel, garden wedding",
  },
  { quote: "My mom cried, my friends danced and nobody asked me where anything was.", who: "Sofia, debut" },
  { quote: "Awards finished on time. In ten years that had never happened.", who: "Jen, HR lead" },
];

export default function Home() {
  return (
    <main>
      <section className="hero relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-ivory">
        <Header overlay />
        <div className="absolute inset-0 -z-20">
          {slides.map((slide, i) => (
            <Image
              key={slide.alt}
              src={slide.src}
              alt={slide.alt}
              fill
              // landscape photos cover a tall phone screen, so ask for more than the screen width
              sizes="(orientation: portrait) 180vw, 100vw"
              placeholder={i === 0 ? "blur" : "empty"}
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "low"}
              style={{ "--i": i } as React.CSSProperties}
              className="slide object-cover"
            />
          ))}
        </div>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/35 to-ink/55" />

        <div className="stagger settle px-5 pb-24 md:px-16 md:pb-20">
          <h1 className="max-w-5xl font-serif text-[clamp(3.5rem,11vw,9.5rem)] font-light leading-[0.92]">
            Your day, <em>without the stress.</em>
          </h1>
          <p style={{ "--i": 1 } as React.CSSProperties} className="mt-7 max-w-md text-lg">
            Wedding and event planning in Metro Manila, Tagaytay and wherever you want to celebrate.
          </p>
          <div style={{ "--i": 2 } as React.CSSProperties} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <Link href="/inquire" className="btn press bg-champagne text-ink hover:brightness-110">
              Plan your event
            </Link>
            <Link href="/events" className="link-line py-2">See our events</Link>
          </div>
        </div>

        <label className="pause-control absolute bottom-5 right-5 cursor-pointer md:right-16">
          <input type="checkbox" className="pause peer sr-only" aria-label="Pause slideshow" />
          <span className="label block p-2 peer-checked:hidden peer-focus-visible:outline-2">Pause</span>
          <span className="label hidden p-2 peer-checked:block peer-focus-visible:outline-2">Play</span>
        </label>
      </section>

      <section className="paper grid gap-14 md:grid-cols-12 md:gap-8 band">
        <div className="md:col-span-6 md:self-center">
          <h2 className="title rise-in">
            Be a guest at <em>your own</em> celebration.
          </h2>
          <p className="mt-8 max-w-lg text-lg text-stone-deep">
            Good planning is mostly invisible. You should remember the vows, the toast and who danced
            badly, not the supplier who got lost on the way to Tagaytay.
          </p>
          <p className="mt-5 max-w-lg text-lg text-stone-deep">
            So we ask a lot of questions early, write everything down and keep the problems on our side
            of the room.
          </p>
          <ul className="label mt-10 space-y-4 border-t border-champagne pt-8">
            <li>One lead planner from first call to last song</li>
            <li>One run sheet every supplier works from</li>
            <li>One number your family can ring on the day</li>
          </ul>
        </div>
        <div className="aspect-[4/5] overflow-hidden md:col-span-5 md:col-start-8">
          <Image
            src={portrait}
            alt="A planner in black writing notes in a notebook"
            placeholder="blur"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="parallax size-full scale-110 object-cover"
          />
        </div>
      </section>

      <section className="bg-ink text-ivory band">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="title rise-in">Recent celebrations</h2>
          <Link href="/events" className="link-line py-2">All events</Link>
        </div>
        <p className="mt-4 text-stone">Styled sample stories with stock photography.</p>
        <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {featured.map((event, i) => (
            <li key={event.slug} className={i === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"}>
              <EventCard
                event={event}
                heading="h3"
                dark
                aspect={i === 0 ? "aspect-[4/5]" : "aspect-[3/2]"}
                sizes={i === 0 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 40vw, 100vw"}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="paper band">
        <h2 className="title rise-in">What we plan</h2>
        <ul className="mt-14">
          {services.map(([name, line]) => (
            <li key={name} className="rise-in grid gap-3 border-t border-champagne py-8 md:grid-cols-12 md:items-baseline">
              <h3 className="font-serif text-4xl font-light md:col-span-6 md:text-5xl">{name}</h3>
              <p className="max-w-md text-stone-deep md:col-span-5 md:col-start-8">{line}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="paper paper-blush band">
        <h2 className="title rise-in">
          Choose how much <em>we carry.</em>
        </h2>
        <ul className="mt-14 grid gap-12 md:grid-cols-3">
          {packages.map((tier) => (
            <li key={tier.name} className="border-t border-ink/30 pt-6">
              <h3 className="font-serif text-3xl font-light">{tier.name}</h3>
              <p className="mt-4">
                <span className="label mr-2">From</span>
                <span className="font-serif text-4xl lining-nums">{peso(tier.from)}</span>
              </p>
              <p className="mt-4 max-w-xs">{tier.line}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center gap-6">
          <Link href="/packages" className="btn press border border-ink">Compare packages</Link>
          <p className="text-sm">Sample pricing.</p>
        </div>
      </section>

      <section className="paper band">
        <h2 className="label text-champagne-deep">Sample testimonials</h2>
        <figure className="rise-in mt-10 max-w-5xl">
          <blockquote className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] font-light italic leading-[1.15]">
            “{testimonials[0].quote}”
          </blockquote>
          <figcaption className="label mt-6 text-stone-deep">{testimonials[0].who}</figcaption>
        </figure>
        <div className="mt-20 grid gap-12 md:grid-cols-2">
          {testimonials.slice(1).map((item) => (
            <figure key={item.who} className="border-t border-champagne pt-8">
              <blockquote className="max-w-md font-serif text-2xl font-light">“{item.quote}”</blockquote>
              <figcaption className="label mt-4 text-stone-deep">{item.who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <InquiryCallout />
    </main>
  );
}
