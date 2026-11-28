"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Shot } from "@/content/types";
import { ArrowRight, CloseIcon } from "./icons";

type GalleryLabels = {
  hint: string;
  close: string;
  previous: string;
  next: string;
};

export function ScreenshotGallery({
  items,
  labels,
}: {
  items: Shot[];
  labels: GalleryLabels;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = index !== null;

  const close = useCallback(() => {
    setIndex(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  const move = useCallback(
    (delta: number) => {
      setIndex((current) =>
        current === null
          ? current
          : (current + delta + items.length) % items.length,
      );
    },
    [items.length],
  );

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
      }
      if (event.key === "ArrowRight") {
        move(1);
      }
      if (event.key === "ArrowLeft") {
        move(-1);
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close, move]);

  const shot = index === null ? null : items[index];

  return (
    <>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {items.map((item, itemIndex) => (
          <button
            key={item.src}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setIndex(itemIndex);
            }}
            className="group text-left"
            aria-label={`${item.title}: ${item.caption}`}
          >
            <div className="rounded-xl border border-line bg-surface-2 p-1.5 transition-colors duration-300 group-hover:border-accent/40">
              <Image
                src={item.src}
                alt={item.alt}
                width={1000}
                height={680}
                sizes="(max-width: 640px) 100vw, 560px"
                className="h-auto w-full rounded-lg border border-black/5"
              />
            </div>
            <div className="mt-3">
              <h3 className="text-sm font-semibold text-fg">{item.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-faint">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-6 text-xs text-faint">{labels.hint}</p>

      {shot ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={shot.title}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
        >
          <div
            className="relative flex max-h-full w-full max-w-5xl flex-col"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {shot.title}
                </p>
                <p className="truncate text-xs text-white/60">{shot.caption}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label={labels.previous}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label={labels.next}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={labels.close}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={1000}
              height={680}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-auto max-h-[78vh] w-full rounded-lg border border-white/10 object-contain"
            />
            <p className="mt-3 text-center font-mono text-[11px] text-white/40">
              {(index ?? 0) + 1} / {items.length}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
