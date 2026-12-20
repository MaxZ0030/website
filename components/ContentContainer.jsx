"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import "../app/globals.css";

export default function ContentContainer({ children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  // Fade-in state for the gray scroll pane used by every page EXCEPT home.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // On home the pane isn't used. Resetting to false here means the pane
    // fades in again next time you leave home.
    setVisible(!isHome);
  }, [isHome]);

  // Home: no gray pane. The landing content floats above the orb canvas
  // (z-index 30 vs. the canvas' 20). The layer ignores the mouse, so the orb
  // stays playable; only the landing cards and button catch clicks.
  // See .landing-layer in globals.css.
  if (isHome) {
    return <div className="landing-layer">{children}</div>;
  }

  return (
    <div
      className={`
        content-container
        ${visible ? "fade-in" : "fade-out"}
      `}
      style={{ zIndex: 1 }}
    >
      <div className="projects-scroll-pane">{children}</div>
    </div>
  );
}