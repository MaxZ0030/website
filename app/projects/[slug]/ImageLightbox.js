"use client";
import { useCallback, useEffect, useState } from "react";

// Click any photo (or looping clip) on a case study page to see it in a big frame.
// - Arrow keys / side buttons move between the article's pictures
// - Escape, the X button, or clicking outside the picture closes it
// - Pictures in the rolling header open on their own (no next/previous)

const GALLERY = ".case-study img.cs-photo, .case-study video.cs-clip";
const CLICKABLE = ".case-study img.cs-photo, .case-study video.cs-clip, .case-study img.cs-slide-img";

function describe(el) {
  const isVideo = el.tagName === "VIDEO";
  const caption =
    el.closest("figure")?.querySelector("figcaption")?.textContent ||
    el.closest(".cs-slide")?.querySelector(".cs-slide-caption")?.textContent ||
    "";
  return {
    kind: isVideo ? "video" : "image",
    src: isVideo ? el.getAttribute("src") : el.currentSrc || el.src,
    alt: el.getAttribute("alt") || el.getAttribute("aria-label") || "",
    caption,
  };
}

export default function ImageLightbox() {
  const [state, setState] = useState(null); // { items: [...], index }

  const close = useCallback(() => setState(null), []);
  const step = useCallback(
    (delta) =>
      setState((s) =>
        s ? { ...s, index: (s.index + delta + s.items.length) % s.items.length } : s
      ),
    []
  );

  // Open on click
  useEffect(() => {
    const onClick = (e) => {
      const el = e.target instanceof Element ? e.target.closest(CLICKABLE) : null;
      if (!el) return;

      if (el.closest(".cs-carousel")) {
        setState({ items: [describe(el)], index: 0 });
        return;
      }
      const all = [...document.querySelectorAll(GALLERY)];
      setState({ items: all.map(describe), index: Math.max(0, all.indexOf(el)) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Keyboard
  useEffect(() => {
    if (!state) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state, close, step]);

  if (!state) return null;
  const item = state.items[state.index];
  const many = state.items.length > 1;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged picture" onClick={close}>
      <button type="button" className="lightbox-close" onClick={close} aria-label="Close">
        ✕
      </button>

      {many && (
        <>
          <button
            type="button"
            className="cs-nav lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous picture"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button
            type="button"
            className="cs-nav lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next picture"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        {item.kind === "video" ? (
          <video key={item.src} src={item.src} controls autoPlay loop muted playsInline />
        ) : (
          <img key={item.src} src={item.src} alt={item.alt} />
        )}
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>
    </div>
  );
}
