"use client";

import { useEffect, useState } from "react";

// Loading screen with the spinning star. Hides as soon as the fonts are ready (max 1.5 seconds).
// On a slow connection the CSS (.splash) hides it even before this script has loaded.
export default function Splash() {
  const [state, setState] = useState("show"); // show -> hide -> gone

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setState("hide");
      setTimeout(() => setState("gone"), 600);
    };
    const timers = [
      setTimeout(() => {
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(finish, finish);
        else finish();
      }, 400),
      setTimeout(finish, 1500),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`splash ${state === "hide" ? "splash-hide" : ""}`} aria-hidden="true">
      <img src="/star.png" alt="" width="64" height="64" className="splash-star" />
    </div>
  );
}
