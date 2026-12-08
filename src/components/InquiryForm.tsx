"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { DatePicker } from "@/components/DatePicker";
import {
  budgets,
  contactMethods,
  emptyInquiry,
  eventTypes,
  guestRange,
  longDate,
  stepFields,
  summarise,
  validate,
  venueStatuses,
  vibes,
  type Inquiry,
} from "@/lib/inquiry";
import birthday from "../../public/photos/birthday-cover.jpg";
import beach from "../../public/photos/hero-3.jpg";
import corporate from "../../public/photos/gala-cover.jpg";
import classic from "../../public/photos/garden-4.jpg";
import garden from "../../public/photos/garden-cover.jpg";
import debut from "../../public/photos/debut-cover.jpg";
import glam from "../../public/photos/hero-2.jpg";
import minimal from "../../public/photos/minimal.jpg";
import rustic from "../../public/photos/candlelight.jpg";

// same order as eventTypes and vibes
const typePhotos = [garden, debut, corporate, birthday];
const vibePhotos = [classic, garden, minimal, rustic, glam, beach];

const titles = [
  "What are we celebrating?",
  "When, and where?",
  "How many guests?",
  "What budget feels right?",
  "What should it feel like?",
  "How do we reach you?",
];
const SUMMARY = titles.length;
const KEY = "everafter-inquiry";

type Saved = { data: Inquiry; step: number; reviewed: boolean };

function restore(): Saved {
  const fresh = { data: emptyInquiry, step: 0, reviewed: false };
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    return saved?.data ? { ...fresh, ...saved, data: { ...emptyInquiry, ...saved.data } } : fresh;
  } catch {
    return fresh; // storage blocked or damaged: start over rather than break
  }
}

// Rendered in the browser only (see InquiryLoader), so reading storage here is safe.
export default function InquiryForm() {
  const [{ data, step, reviewed }, setState] = useState(restore);
  const [errors, setErrors] = useState<Partial<Record<keyof Inquiry, string>>>({});
  const [status, setStatus] = useState<"editing" | "sending" | "sent" | "demo">("editing");
  const [failure, setFailure] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const done = status === "sent" || status === "demo";

  useEffect(() => {
    try {
      if (!done) sessionStorage.setItem(KEY, JSON.stringify({ data, step, reviewed }));
      else sessionStorage.removeItem(KEY);
    } catch {} // the form still works without storage
  }, [data, step, reviewed, done]);

  function set<K extends keyof Inquiry>(field: K, value: Inquiry[K]) {
    setState((s) => ({ ...s, data: { ...s.data, [field]: value } }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  // render first, then move focus so keyboard and screen reader users land on the new step
  function go(to: number) {
    flushSync(() => setState((s) => ({ ...s, step: to, reviewed: s.reviewed || to === SUMMARY })));
    heading.current?.focus();
  }

  function next(event: React.FormEvent) {
    event.preventDefault();
    if (step === SUMMARY) return void send();
    const all = validate(data);
    const here = Object.fromEntries(stepFields[step].filter((f) => all[f]).map((f) => [f, all[f]]));
    if (Object.keys(here).length) {
      flushSync(() => setErrors(here));
      document.querySelector<HTMLElement>("#inquiry [aria-invalid='true']")?.focus();
      return;
    }
    // after editing from the summary, go straight back to it
    go(reviewed ? SUMMARY : step + 1);
  }

  async function send() {
    setStatus("sending");
    setFailure("");
    try {
      const response = await fetch("/api/inquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (response.ok) {
        flushSync(() => setStatus(result.sent ? "sent" : "demo"));
        heading.current?.focus();
        return;
      }
      setStatus("editing");
      const bad = stepFields.findIndex((fields) => fields.some((f) => result.errors?.[f]));
      if (bad >= 0) {
        setErrors(result.errors);
        go(bad);
      } else setFailure(result.error);
    } catch {
      setStatus("editing");
      setFailure("No connection. Your answers are saved, so please try again.");
    }
  }

  const headingProps = {
    ref: heading,
    tabIndex: -1,
    className: "title outline-none",
  };

  const error = (field: keyof Inquiry) =>
    errors[field] && (
      <p role="alert" id={`${field}-error`} className="mt-3 text-sm text-[#9b2c1f]">
        {errors[field]}
      </p>
    );

  const invalid = (field: keyof Inquiry) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${field}-error` } : {};

  // radio or checkbox dressed as a chip; the real input stays for keyboard and screen readers
  const chips = (field: "venue" | "budget" | "contact", options: string[]) => (
    <div className="flex flex-wrap gap-3">
      {options.map((option) => (
        <label key={option} className="press cursor-pointer">
          <input
            type="radio"
            name={field}
            checked={data[field] === option}
            onChange={() => set(field, option)}
            className="peer sr-only"
            {...invalid(field)}
          />
          <span className="num block border border-ink/30 px-5 py-3 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
            {option}
          </span>
        </label>
      ))}
    </div>
  );

  const picture = (
    type: "radio" | "checkbox",
    field: "type" | "vibes",
    option: string,
    photo: StaticImageData,
    checked: boolean,
    onChange: () => void,
    disabled = false,
  ) => (
    <label key={option} className={`press block cursor-pointer ${disabled ? "opacity-40" : ""}`}>
      <input
        type={type}
        name={field}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="peer sr-only"
        {...invalid(field)}
      />
      <span className="block border border-transparent p-1.5 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-ivory peer-focus-visible:outline-2">
        <Image
          src={photo}
          alt=""
          placeholder="blur"
          sizes="(min-width: 768px) 300px, 50vw"
          className="aspect-[4/3] w-full object-cover"
        />
        <span className="label block py-3 text-center max-md:tracking-[0.12em]">{option}</span>
      </span>
    </label>
  );

  if (done)
    return (
      <div className="stagger settle py-10">
        <h1 {...headingProps}>Thank you, {data.name.trim().split(" ")[0]}.</h1>
        <p style={{ "--i": 1 } as React.CSSProperties} className="mt-6 max-w-lg text-lg">
          {status === "sent"
            ? `Your inquiry is on its way. We’ll reply by ${data.contact.toLowerCase()} within two working days.`
            : "This is a portfolio demo, so your inquiry was checked but not sent or stored anywhere."}
        </p>
        <button
          style={{ "--i": 2 } as React.CSSProperties}
          type="button"
          onClick={() => {
            setState({ data: emptyInquiry, step: 0, reviewed: false });
            setStatus("editing");
          }}
          className="btn press mt-10 cursor-pointer border border-ink"
        >
          Start another inquiry
        </button>
      </div>
    );

  const shown = Math.min(step + 1, titles.length);
  // one row per step, in step order, so "Edit" can jump by index
  const rows: [string, string][] = [
    ["Event", data.type],
    ["Date and venue", `${data.date ? longDate(data.date) : ""}, ${data.venue.toLowerCase()}`],
    ["Guests", `About ${data.guests}`],
    ["Budget", data.budget],
    ["Feel", data.vibes.join(", ")],
    ["Contact", `${data.name}, ${data.email}, ${data.mobile} (by ${data.contact.toLowerCase()})`],
  ];

  return (
    <form id="inquiry" onSubmit={next} noValidate>
      <div
        role="progressbar"
        aria-label="Inquiry progress"
        aria-valuemin={1}
        aria-valuemax={titles.length}
        aria-valuenow={shown}
        className="h-px bg-ink/15"
      >
        <div
          className="h-px origin-left bg-champagne-deep transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${shown / titles.length})` }}
        />
      </div>
      <p className="label num mt-4 mb-10 text-stone-deep">
        {step === SUMMARY ? "Check your answers" : `Step ${shown} of ${titles.length}`}
      </p>

      <div key={step} className="stagger">
        <div>
          {step === SUMMARY ? (
            <>
              <h1 {...headingProps}>{summarise(data)}</h1>
              <dl className="mt-10 bg-blush/50 px-6 py-2">
                {rows.map(([term, value], i) => (
                  <div key={term} className="flex items-start gap-4 border-b border-ink/15 py-4 last:border-0">
                    <div className="min-w-0 flex-1">
                      <dt className="label text-champagne-deep">{term}</dt>
                      <dd className="num mt-1 break-words">{value}</dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Edit ${term}`}
                      className="link-line cursor-pointer py-2 text-sm"
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <fieldset>
              <legend className="contents">
                <h1 {...headingProps}>{titles[step]}</h1>
              </legend>
              <div className="mt-10">
                {step === 0 && (
                  <>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                      {eventTypes.map((type, i) =>
                        picture("radio", "type", type, typePhotos[i], data.type === type, () => set("type", type)),
                      )}
                    </div>
                    {error("type")}
                  </>
                )}

                {step === 1 && (
                  <>
                    <p id="date-label" className="label text-champagne-deep">
                      Event date
                    </p>
                    <DatePicker value={data.date} onChange={(date) => set("date", date)} {...invalid("date")} />
                    {error("date")}
                    <p className="label mt-10 mb-4 text-champagne-deep">Venue</p>
                    {chips("venue", venueStatuses)}
                    {error("venue")}
                  </>
                )}

                {step === 2 && (
                  <>
                    <label htmlFor="guests" className="block font-serif text-6xl font-light lining-nums">
                      ~{data.guests} <span className="text-3xl">guests</span>
                    </label>
                    <input
                      id="guests"
                      type="range"
                      {...guestRange}
                      value={data.guests}
                      onChange={(e) => set("guests", Number(e.target.value))}
                      className="mt-8 w-full max-w-xl accent-champagne-deep"
                      {...invalid("guests")}
                    />
                    <p className="num flex max-w-xl justify-between text-sm text-stone-deep">
                      <span>{guestRange.min}</span>
                      <span>{guestRange.max}</span>
                    </p>
                    {error("guests")}
                  </>
                )}

                {step === 3 && (
                  <>
                    {chips("budget", budgets)}
                    {error("budget")}
                  </>
                )}

                {step === 4 && (
                  <>
                    <p className="mb-6 text-stone-deep" role="status">
                      Pick two or three. {data.vibes.length} chosen.
                    </p>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                      {vibes.map((vibe, i) => {
                        const checked = data.vibes.includes(vibe);
                        return picture(
                          "checkbox",
                          "vibes",
                          vibe,
                          vibePhotos[i],
                          checked,
                          () => set("vibes", checked ? data.vibes.filter((v) => v !== vibe) : [...data.vibes, vibe]),
                          !checked && data.vibes.length >= 3,
                        );
                      })}
                    </div>
                    {error("vibes")}
                  </>
                )}

                {step === 5 && (
                  <div className="max-w-xl space-y-7">
                    {(
                      [
                        ["name", "Your name", "text", "name"],
                        ["email", "Email", "email", "email"],
                        ["mobile", "Mobile number", "tel", "tel"],
                      ] as const
                    ).map(([field, label, type, autoComplete]) => (
                      <div key={field}>
                        <label htmlFor={field} className="label block text-champagne-deep">
                          {label}
                        </label>
                        <input
                          id={field}
                          type={type}
                          autoComplete={autoComplete}
                          value={data[field]}
                          onChange={(e) => set(field, e.target.value)}
                          className="mt-2 w-full border-b border-ink/40 bg-transparent py-3 text-lg focus:border-ink"
                          {...invalid(field)}
                        />
                        {error(field)}
                      </div>
                    ))}
                    <div>
                      <p className="label mb-4 text-champagne-deep">Best way to reach you</p>
                      {chips("contact", contactMethods)}
                      {error("contact")}
                    </div>
                  </div>
                )}
              </div>
            </fieldset>
          )}
        </div>
      </div>

      {failure && (
        <p role="alert" className="mt-8 text-[#9b2c1f]">
          {failure}
        </p>
      )}

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="btn press cursor-pointer border border-ink">
            Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn press cursor-pointer bg-champagne text-ink hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
        >
          {step !== SUMMARY ? "Next" : status === "sending" ? "Sending…" : "Send inquiry"}
        </button>
      </div>
    </form>
  );
}
