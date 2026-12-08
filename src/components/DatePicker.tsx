"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { addDays, addMonths, clampDate, monthCells, weekday } from "@/lib/calendar";
import { todayInManila } from "@/lib/inquiry";

const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(new Date(date));
const fullDate = (date: string) => format(date, { dateStyle: "full" });
const months = Array.from({ length: 12 }, (_, i) => format(addMonths("2000-01-01", i), { month: "long" }));
const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const arrow = "press size-11 cursor-pointer text-xl text-champagne-deep aria-disabled:cursor-default aria-disabled:opacity-25";
const select = "cursor-pointer bg-transparent py-2 font-serif text-2xl font-light lining-nums";

type Props = { value: string; onChange: (date: string) => void } & Pick<
  React.AriaAttributes,
  "aria-invalid" | "aria-describedby"
>;

// A pop-up month calendar in a native <dialog>, which gives Esc, the focus trap and the backdrop.
export function DatePicker({ value, onChange, ...aria }: Props) {
  const today = todayInManila();
  const first = addDays(today, 1); // earliest day that can be picked
  const floor = `${first.slice(0, 7)}-01`; // earliest month shown
  const last = `${Number(today.slice(0, 4)) + 5}-12-31`; // same limit as validate()

  const [cursor, setCursor] = useState(first); // the day with keyboard focus; its month is on screen
  const [triedPast, setTriedPast] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  // hidden pages stay mounted in Next.js, so close the pop-up on the way out
  useLayoutEffect(() => {
    const node = dialog.current;
    return () => node?.close();
  }, []);

  const [year, month] = cursor.split("-").map(Number);
  const cells = monthCells(cursor);

  function show(date: string) {
    flushSync(() => {
      setCursor(clampDate(date, floor, last));
      setTriedPast(false);
    });
  }

  function focusDay(date: string) {
    show(date);
    dialog.current?.querySelector<HTMLElement>("[data-cursor]")?.focus();
  }

  function open() {
    show(value || first);
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLElement>("[data-cursor]")?.focus();
  }

  function pick(date: string) {
    if (date < first) return setTriedPast(true);
    onChange(date);
    dialog.current?.close();
  }

  function keys(event: React.KeyboardEvent) {
    const years = event.shiftKey ? 12 : 1;
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(cursor, -1),
      ArrowRight: () => addDays(cursor, 1),
      ArrowUp: () => addDays(cursor, -7),
      ArrowDown: () => addDays(cursor, 7),
      Home: () => addDays(cursor, -weekday(cursor)),
      End: () => addDays(cursor, 6 - weekday(cursor)),
      PageUp: () => addMonths(cursor, -years),
      PageDown: () => addMonths(cursor, years),
    };
    if (!moves[event.key]) return;
    event.preventDefault();
    focusDay(moves[event.key]());
  }

  return (
    <>
      <button
        ref={trigger}
        id="date"
        type="button"
        aria-haspopup="dialog"
        aria-labelledby="date-label date"
        onClick={open}
        className="press mt-3 flex w-full max-w-sm cursor-pointer items-center justify-between gap-6 border-b border-ink py-3 text-left text-xl"
        {...aria}
      >
        <span className={value ? "num" : "text-stone-deep"}>{value ? fullDate(value) : "Choose a date"}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 fill-none stroke-champagne-deep">
          <path d="M4 6h16v14H4zM4 10.5h16M8 3v5M16 3v5" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        aria-label="Choose your event date"
        onClose={() => trigger.current?.focus()}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="calendar m-auto w-[min(24rem,calc(100vw-1.5rem))] border border-champagne bg-ivory p-0 text-ink backdrop:bg-ink/60"
      >
        <div className="p-3 sm:p-5">
          <div className="flex items-center justify-between border-b border-champagne pb-3">
            <button
              type="button"
              aria-label="Previous month"
              aria-disabled={cursor.slice(0, 7) === floor.slice(0, 7)}
              onClick={() => show(addMonths(cursor, -1))}
              className={arrow}
            >
              ←
            </button>
            {/* form="none": not part of the inquiry form, so Enter here can't press Next */}
            <div className="flex gap-3">
              <select
                form="none"
                aria-label="Month"
                value={month}
                onChange={(e) => show(addMonths(cursor, Number(e.target.value) - month))}
                className={select}
              >
                {months.map((name, i) => (
                  <option key={name} value={i + 1}>
                    {name}
                  </option>
                ))}
              </select>
              <select
                form="none"
                aria-label="Year"
                value={year}
                onChange={(e) => show(addMonths(cursor, (Number(e.target.value) - year) * 12))}
                className={select}
              >
                {Array.from({ length: Number(last.slice(0, 4)) - Number(floor.slice(0, 4)) + 1 }, (_, i) => {
                  const option = Number(floor.slice(0, 4)) + i;
                  return (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  );
                })}
              </select>
            </div>
            <button
              type="button"
              aria-label="Next month"
              aria-disabled={cursor.slice(0, 7) === last.slice(0, 7)}
              onClick={() => show(addMonths(cursor, 1))}
              className={arrow}
            >
              →
            </button>
          </div>

          <table role="grid" onKeyDown={keys} className="mt-3 w-full table-fixed border-collapse">
            <caption className="sr-only" aria-live="polite">
              {months[month - 1]} {year}
            </caption>
            <thead>
              <tr>
                {weekdays.map((day) => (
                  <th key={day} scope="col" abbr={day} className="label py-2 text-stone-deep">
                    {day[0]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3, 4, 5].map((week) => (
                <tr key={week}>
                  {cells.slice(week * 7, week * 7 + 7).map((date, i) => (
                    <td key={date ?? i} aria-selected={date ? date === value : undefined} className="h-11 p-0">
                      {date && (
                        <button
                          type="button"
                          data-cursor={date === cursor || undefined}
                          tabIndex={date === cursor ? 0 : -1}
                          aria-label={fullDate(date)}
                          aria-current={date === today ? "date" : undefined}
                          aria-disabled={date < first || undefined}
                          onClick={() => pick(date)}
                          className={`num press size-11 max-w-full cursor-pointer aria-[current=date]:underline aria-disabled:cursor-default aria-disabled:text-ink/30 ${
                            date === value ? "bg-ink text-ivory" : "hover:bg-blush aria-disabled:hover:bg-transparent"
                          }`}
                        >
                          {Number(date.slice(8))}
                        </button>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-champagne pt-3">
            <p role="status" className="text-sm text-[#9b2c1f]">
              {triedPast && "Pick a future date"}
            </p>
            <button type="button" onClick={() => dialog.current?.close()} className="label press cursor-pointer p-3">
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
