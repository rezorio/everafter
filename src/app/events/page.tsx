import type { Metadata } from "next";
import { EventGrid } from "@/components/EventGrid";
import { Header } from "@/components/Header";
import { InquiryCallout } from "@/components/InquiryCallout";

export const metadata: Metadata = {
  title: "Events",
  description: "Sample weddings, debuts, corporate dinners and milestone birthdays, with photos and colour palettes.",
};

export default function EventsPage() {
  return (
    <main>
      <div className="paper">
        <Header />
        <section className="band !pt-14 md:!pb-52">
          <h1 className="title max-w-3xl">
            Celebrations, <em>start to finish.</em>
          </h1>
          <p className="mt-6 mb-12 max-w-md text-stone-deep">
            Styled sample stories with stock photography. Pick one to see the venue, colours and suppliers.
          </p>
          <EventGrid />
        </section>
      </div>
      <InquiryCallout />
    </main>
  );
}
