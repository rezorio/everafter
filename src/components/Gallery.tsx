"use client";

import Image, { type StaticImageData } from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

type Photo = { src: StaticImageData; alt: string };

// The native <dialog> gives us the focus trap, Esc to close and focus return for free.
export function Gallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const photo = photos[index];

  const step = (by: number) => setIndex((i) => (i + by + photos.length) % photos.length);

  // Next.js keeps the previous page mounted but hidden, so close the dialog on the way out
  useLayoutEffect(() => {
    const el = dialog.current;
    return () => el?.close();
  }, []);

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-6">
        {photos.map((item, i) => (
          <li key={item.alt} className="mb-3 break-inside-avoid md:mb-6">
            <button
              type="button"
              aria-label={`Open photo ${i + 1}: ${item.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="press block w-full cursor-zoom-in"
            >
              <Image
                src={item.src}
                alt={item.alt}
                placeholder="blur"
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-ivory backdrop:bg-ink open:flex open:flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4">
          <p className="label num">
            {index + 1} / {photos.length}
          </p>
          <button type="button" onClick={() => dialog.current?.close()} className="label press cursor-pointer p-2">
            Close
          </button>
        </div>
        <div
          className="relative flex-1 touch-pan-y"
          onPointerDown={(e) => (swipeStart.current = e.clientX)}
          onPointerUp={(e) => {
            const moved = swipeStart.current === null ? 0 : e.clientX - swipeStart.current;
            if (Math.abs(moved) > 50) step(moved > 0 ? -1 : 1);
            swipeStart.current = null;
          }}
        >
          <Image
            key={photo.alt}
            src={photo.src}
            alt={photo.alt}
            fill
            placeholder="blur"
            sizes="100vw"
            draggable={false}
            className="object-contain"
          />
        </div>
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <button type="button" onClick={() => step(-1)} className="label press cursor-pointer p-2">
            Previous
          </button>
          <p aria-live="polite" className="hidden text-center text-sm text-stone sm:block">
            {photo.alt}
          </p>
          <button type="button" onClick={() => step(1)} className="label press cursor-pointer p-2">
            Next
          </button>
        </div>
      </dialog>
    </>
  );
}
