import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { InquiryLoader } from "@/components/InquiryLoader";

export const metadata: Metadata = {
  title: "Inquire",
  description: "Tell us about your event in six short questions.",
};

export default function InquirePage() {
  return (
    <main className="paper">
      <Header />
      <div className="mx-auto min-h-[75svh] max-w-5xl px-5 pb-24 pt-10 md:px-16">
        <InquiryLoader />
      </div>
    </main>
  );
}
