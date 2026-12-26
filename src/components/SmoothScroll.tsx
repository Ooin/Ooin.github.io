"use client";

import { useEffect } from "react";
import { scrollToId } from "./smoothScroll";

/**
 * Routes every same-page "#section" link through the eased scroll.
 * Modified clicks (new tab, etc.) keep the browser default.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!link) return;
      const id = (link.getAttribute("href") ?? "").slice(1);
      if (id && !document.getElementById(id)) return;
      e.preventDefault();
      scrollToId(id);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
