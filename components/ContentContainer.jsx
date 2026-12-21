"use client";
import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import "../app/globals.css";

// How long the old page fades out before we navigate (ms).
// Keep in sync with the 0.25s transitions in globals.css (.page-fade.leaving, .landing-layer.leaving).
const LEAVE_MS = 250;

// If a navigation hasn't landed after this long, stop fading and show the page again.
const GIVE_UP_MS = 2500;

// Joins class names without stray spaces, so server and client markup always match exactly
const cx = (...names) => names.filter(Boolean).join(" ");

export default function ContentContainer({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  // Project pages get a wider pane (thinner side margins). See .projects-scroll-pane.wide in globals.css
  const wide = pathname.startsWith("/projects");

  // Fade-in state for the gray container used by every page EXCEPT home.
  const [visible, setVisible] = useState(false);

  // The page we're fading toward (e.g. "/projects"), or null when nothing is pending.
  const [leavingTo, setLeavingTo] = useState(null);

  const paneRef = useRef(null);
  const pending = useRef(null); // { to, timers: [...] }

  useEffect(() => {
    // On home the gray pane isn't used. Resetting to false here means the pane
    // fades in again next time you leave home.
    setVisible(!isHome);
  }, [isHome]);

  // The page we were heading to has arrived: stop fading.
  // (If a different page arrived first, e.g. from rapid clicking, keep waiting for the latest click.)
  useEffect(() => {
    const p = pending.current;
    if (p && p.to === pathname) {
      p.timers.forEach(clearTimeout);
      pending.current = null;
      setLeavingTo(null);
    }
  }, [pathname]);

  // Clean up timers if this component ever unmounts
  useEffect(() => {
    return () => {
      if (pending.current) pending.current.timers.forEach(clearTimeout);
    };
  }, []);

  // Intercept clicks on internal links: fade the page out first, THEN navigate.
  // The most recent click always wins, and a click is never swallowed.
  // (Runs in the capture phase so it gets the click before Next's <Link> does.)
  useEffect(() => {
    const clearPending = () => {
      if (pending.current) pending.current.timers.forEach(clearTimeout);
      pending.current = null;
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (!a || !a.getAttribute("href")) return;
      if (a.target && a.target !== "_self") return; // new-tab links
      if (a.hasAttribute("download")) return;

      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return; // external links
      if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // files like /assets/something.pdf
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = url.pathname;

      // A link to the page we're already on: cancel any fade in progress and let
      // the click behave normally (this is what used to leave the page stuck/invisible).
      if (target === window.location.pathname) {
        if (pending.current) {
          clearPending();
          setLeavingTo(null);
        }
        return;
      }

      e.preventDefault();
      e.stopPropagation();

      // Already heading there (double click): nothing more to do
      if (pending.current && pending.current.to === target) return;

      // Otherwise this click replaces whatever was pending
      clearPending();
      setLeavingTo(target);

      const go = setTimeout(() => {
        // The old content is invisible by now, so reset scroll without anyone seeing it
        if (paneRef.current) paneRef.current.scrollTop = 0;
        router.push(url.pathname + url.search + url.hash);
      }, LEAVE_MS);

      // Safety net: if the page never arrives, show the current page again
      const giveUp = setTimeout(() => {
        pending.current = null;
        setLeavingTo(null);
      }, GIVE_UP_MS);

      pending.current = { to: target, timers: [go, giveUp] };
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  const fadingThisPage = leavingTo !== null && leavingTo !== pathname;
  const fadingToHome = fadingThisPage && leavingTo === "/";

  // Home: no gray pane. The landing content floats above the orb canvas
  // (z-index 30 vs. the canvas' 20). The layer ignores the mouse, so the orb
  // stays playable; only the landing cards and button catch clicks.
  // See .landing-layer in globals.css.
  if (isHome) {
    return (
      <div className={cx("landing-layer", fadingThisPage && "leaving")}>{children}</div>
    );
  }

  return (
    <div
      className={cx(
        "content-container",
        visible ? "fade-in" : "fade-out",
        fadingToHome && "leaving-home"
      )}
      style={{ zIndex: 1 }}
    >
      <div ref={paneRef} className={cx("projects-scroll-pane", wide && "wide")}>
        {/* The gray pane stays put. Only this wrapper fades. It remounts on every
            route change, which is what plays the fade-in for the new page. */}
        <div
          key={pathname}
          className={cx("page-fade", fadingThisPage && !fadingToHome && "leaving")}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
