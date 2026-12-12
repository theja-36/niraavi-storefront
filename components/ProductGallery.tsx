"use client";

import { useState } from "react";
import type { Image } from "@/content/schema";
import { asset } from "@/lib/asset";

/** Main image with thumbnails. Hover (pointer) or tap to zoom; zoom follows the pointer. */
export function ProductGallery({ images, name }: { images: Image[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const img = images[active];

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="flex flex-col gap-3 md:flex-row-reverse md:gap-4">
      <div className="relative flex-1">
        <div
          className={`bg-surface rounded-brand relative aspect-[4/5] overflow-hidden ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setZoom(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setZoom(false);
          }}
          onPointerMove={move}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
            setZoom((z) => !z);
          }}
        >
          <img
            key={img.src}
            src={asset(img.src)}
            alt={img.alt}
            width={1200}
            height={1500}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out"
            style={{ transform: zoom ? "scale(2)" : "scale(1)", transformOrigin: origin }}
          />
        </div>
        <p className="sr-only" aria-live="polite">
          {`${name}: image ${active + 1} of ${images.length}`}
        </p>
      </div>
      {images.length > 1 && (
        <ul className="no-scrollbar flex gap-3 overflow-x-auto md:w-20 md:flex-col md:overflow-visible lg:w-24" aria-label="Product images">
          {images.map((im, i) => (
            <li key={im.src} className="w-20 shrink-0 md:w-full">
              <button
                type="button"
                onClick={() => {
                  setActive(i);
                  setZoom(false);
                }}
                aria-label={`Show image ${i + 1}: ${im.alt}`}
                aria-pressed={i === active}
                className={`bg-surface rounded-brand block w-full overflow-hidden ring-offset-2 ring-offset-[var(--c-bg)] transition ${i === active ? "ring-fg ring-1" : "opacity-70 hover:opacity-100"}`}
              >
                <img src={asset(im.src)} alt="" width={240} height={300} loading="lazy" className="aspect-[4/5] h-auto w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
