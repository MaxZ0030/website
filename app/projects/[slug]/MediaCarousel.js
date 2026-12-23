"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const IMAGE_MS = 5000; // how long each image stays up
const VIDEO_IDLE_MS = 7000; // if nobody presses play, the trailer waits this long, then the carousel moves on

const cx = (...names) => names.filter(Boolean).join(" ");

// Rolling header for a case study: the trailer first, then the images from the article.
// - Moves on by itself, but pauses while the mouse is over it or the video is playing.
// - Dots, the side buttons and the left/right arrow keys all work.
export default function MediaCarousel({ slides, title }) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const videoRefs = useRef({});

  const goTo = useCallback((i) => setIndex(((i % count) + count) % count), [count]);

  // Stop any video that is no longer on screen
  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([key, video]) => {
      if (video && Number(key) !== index) video.pause();
    });
    if (slides[index] && slides[index].type !== "video") setVideoPlaying(false);
  }, [index, slides]);

  // Auto-advance
  useEffect(() => {
    if (count < 2 || hovering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slide = slides[index];
    if (slide.type === "video" && videoPlaying) return; // let the trailer play

    const ms = slide.type === "image" ? IMAGE_MS : VIDEO_IDLE_MS;
    const timer = setTimeout(() => goTo(index + 1), ms);
    return () => clearTimeout(timer);
  }, [index, hovering, videoPlaying, count, slides, goTo]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "ArrowRight") goTo(index + 1);
  };

  return (
    <div
      className="cs-carousel"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onKeyDown={onKeyDown}
    >
      <div
        className="cs-carousel-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} media`}
        tabIndex={0}
      >
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={`${s.type}-${i}`}
              className={cx("cs-slide", active && "active")}
              aria-hidden={!active}
            >
              {s.type === "video" && (
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={s.src}
                  poster={s.poster || undefined}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => active && setVideoPlaying(true)}
                  onPause={() => active && setVideoPlaying(false)}
                  onEnded={() => {
                    setVideoPlaying(false);
                    if (active) goTo(i + 1);
                  }}
                />
              )}

              {s.type === "youtube" && active && (
                <iframe
                  src={s.src}
                  title={`${title} video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}

              {s.type === "image" && (
                <>
                  {/* blurred copy of the image fills the letterbox bars */}
                  <div
                    className="cs-slide-bg"
                    style={{ backgroundImage: `url(${s.src})` }}
                    aria-hidden="true"
                  />
                  <img src={s.src} alt={s.alt || s.caption || ""} className="cs-slide-img" />
                  {s.caption && <div className="cs-slide-caption">{s.caption}</div>}
                </>
              )}
            </div>
          );
        })}

        {count > 1 && (
          <>
            <button
              type="button"
              className="cs-nav cs-nav-prev"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              className="cs-nav cs-nav-next"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="cs-dots">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              className={cx("cs-dot", i === index && "active")}
              onClick={() => goTo(i)}
              aria-label={`Show slide ${i + 1} of ${count}`}
              aria-current={i === index ? "true" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
