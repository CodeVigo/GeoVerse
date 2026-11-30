"use client";

import { useEffect, useState } from "react";

export function ThemeSwitch() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: light)");
    function sync() {
      let saved: string | null = null;
      try { saved = localStorage.getItem("geoverse-theme"); } catch {}
      const next = saved === "light" || (saved !== "dark" && media.matches);
      document.documentElement.dataset.theme = next ? "light" : "dark";
      setLight(next);
    }
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle() {
    const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(theme === "light");
    try { localStorage.setItem("geoverse-theme", theme); } catch {}
  }

  const label = light ? "Switch to dark theme" : "Switch to light theme";
  return <button type="button" onClick={toggle} aria-label={label} title={label}
    className="glass grid h-9 w-9 shrink-0 place-items-center rounded-full text-lg text-white">
    <span aria-hidden="true">{light ? "☾" : "☀"}</span>
  </button>;
}
