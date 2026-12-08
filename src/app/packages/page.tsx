import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { InquiryCallout } from "@/components/InquiryCallout";
import { inclusions, milestones, packages, peso } from "@/data/packages";

export const metadata: Metadata = {
  title: "Packages",
  description: `Day-of coordination, partial and full planning, from ${peso(packages[0].from)}. See what each includes.`,
};

const short = ["Day-of", "Partial", "Full"];

export default function PackagesPage() {
  return (
    <main>
      <div className="paper paper-blush">
        <Header />
        <section className="band !pt-14">
          <h1 className="title max-w-3xl">
            Choose how much <em>we carry.</em>
          </h1>
          <p className="mt-6 max-w-md">
            Sample pricing in Philippine pesos. Your quote depends on the date, venue and guest count.
          </p>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {packages.map((tier, i) => {
              const main = i === packages.length - 1;
              return (
                <li key={tier.name} className={`flex flex-col p-8 ${main ? "bg-ink text-ivory" : "bg-ivory"}`}>
                  <h2 className="font-serif text-3xl font-light">{tier.name}</h2>
                  <p className="mt-6">
                    <span className="label mr-2">From</span>
                    <span className="font-serif text-4xl lining-nums">{peso(tier.from)}</span>
                  </p>
                  <p className="mt-4 mb-10">{tier.line}</p>
                  <Link
                    href="/inquire"
                    aria-label={`Ask about ${tier.name}`}
                    className={`btn press mt-auto ${main ? "bg-champagne text-ink hover:brightness-110" : "border border-ink"}`}
                  >
                    Ask about this
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <section className="paper band">
        <h2 className="title rise-in">What’s included</h2>
        <table className="mt-12 w-full border-collapse text-left">
          <caption className="sr-only">What each planning package includes</caption>
          <thead>
            <tr className="label border-b border-champagne">
              <th scope="col" className="py-4 font-medium">
                <span className="sr-only">Service</span>
              </th>
              {short.map((name) => (
                <th key={name} scope="col" className="w-[18%] py-4 text-center font-medium max-md:tracking-[0.08em]">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {inclusions.map(([service, ...tiers]) => (
              <tr key={service} className="border-b border-champagne/50">
                <th scope="row" className="py-4 pr-3 font-normal">
                  {service}
                </th>
                {tiers.map((included, i) => (
                  <td key={short[i]} className="text-center">
                    <span aria-hidden="true" className={included ? "text-champagne-deep" : "text-stone"}>
                      {included ? "●" : "–"}
                    </span>
                    <span className="sr-only">{included ? "Included" : "Not included"}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="band bg-ink text-ivory">
        <h2 className="title rise-in">
          Your 12 months <em>to the big day.</em>
        </h2>
        <p className="mt-6 text-stone">Choose a milestone to see what we handle.</p>
        {/* exclusive <details>: one note open at a time, no JavaScript.
            On wide screens every note shares the space under the row. */}
        <ol className="relative mt-14 lg:grid lg:grid-cols-7 lg:pb-32">
          {milestones.map(([when, title, note], i) => (
            <li key={when} className="border-champagne max-lg:border-l lg:border-t">
              <details name="timeline" open={i === 0} className="group">
                <summary className="press block cursor-pointer list-none py-5 pr-3 max-lg:pl-6 lg:pt-7">
                  <span className="label num block text-champagne">{when}</span>
                  <span className="mt-2 block font-serif text-2xl font-light underline-offset-4 group-open:italic group-open:underline">
                    {title}
                  </span>
                </summary>
                <p className="pb-5 text-ivory/80 max-lg:pl-6 lg:absolute lg:bottom-0 lg:left-0 lg:max-w-xl lg:pb-0 lg:font-serif lg:text-3xl lg:font-light">
                  {note}
                </p>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <InquiryCallout />
    </main>
  );
}
