import Image from "next/image";
import Link from "next/link";
import candlelight from "../../public/photos/candlelight.jpg";

export function InquiryCallout() {
  return (
    <section className="relative isolate overflow-hidden bg-ink px-5 py-32 text-center text-ivory md:py-48">
      {/* background 19: blurred reception photo, so a small file is enough */}
      <Image src={candlelight} alt="" fill sizes="40vw" className="-z-20 scale-110 object-cover blur-xl saturate-125" />
      <div className="absolute inset-0 -z-10 bg-ink/60" />
      <h2 className="title rise-in mx-auto max-w-3xl">
        Tell us the date. <em>We’ll take it from there.</em>
      </h2>
      <p className="mx-auto mt-6 max-w-md">Six short questions, about two minutes.</p>
      <Link href="/inquire" className="btn press mt-10 bg-champagne text-ink hover:brightness-110">
        Plan your event
      </Link>
    </section>
  );
}
