"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "@/lib/i18n/client";
import { interpolate } from "@/lib/i18n/utils";

export type MediaGalleryItem = {
  src: string;
  title: string;
  alt: string;
  topic?: { href: string; title: string };
};

/**
 * Infographic cards that open a viewer showing the whole graphic (the cards crop it),
 * with previous/next, arrow-key navigation, and a link to the topic it explains.
 */
export function MediaGallery({ items }: { items: MediaGalleryItem[] }) {
  const t = useTranslations();
  const labels = t.knowledgeHub.mediaViewer;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpenIndex((index) => (index === null ? index : (index + delta + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    } else if (openIndex === null && dialog.open) {
      dialog.close();
    }
  }, [openIndex]);

  const current = openIndex === null ? null : items[openIndex];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <article key={item.src} className="creco-card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="block overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={640}
                  height={480}
                  className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="block p-5">
                <span className="block text-lg font-bold text-creco-black group-hover:text-creco-primary dark:text-foreground">
                  {item.title}
                </span>
                <span className="mt-2 block text-sm text-creco-muted">{item.alt}</span>
              </span>
            </button>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="fixed inset-0 z-[200] m-auto max-h-[95vh] w-[min(64rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-border bg-background p-0 shadow-xl backdrop:bg-black/70 open:flex open:flex-col"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {current && openIndex !== null && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-3">
              <div>
                <h2 id={titleId} className="text-lg font-bold text-foreground">
                  {current.title}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {interpolate(labels.counter, { current: String(openIndex + 1), total: String(items.length) })}
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                className="creco-btn creco-btn-secondary shrink-0 whitespace-nowrap text-sm"
                autoFocus
              >
                {labels.close} ✕
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto">
              <div className="bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized static infographic shown whole */}
                <img src={current.src} alt={current.alt} className="mx-auto block h-auto max-h-[70vh] w-auto max-w-full" />
              </div>
              <div className="space-y-2 px-5 py-3">
                <p className="text-sm text-foreground">{current.alt}</p>
                {current.topic && (
                  <Link href={current.topic.href} className="inline-block text-sm font-semibold text-creco-primary no-underline">
                    {interpolate(labels.relatedTopic, { topic: current.topic.title })} →
                  </Link>
                )}
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-border px-5 py-3">
              <button type="button" onClick={() => step(-1)} className="creco-btn creco-btn-secondary text-sm">
                ← {labels.previous}
              </button>
              <button type="button" onClick={() => step(1)} className="creco-btn creco-btn-primary text-sm">
                {labels.next} →
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
