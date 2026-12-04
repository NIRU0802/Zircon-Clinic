"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export default function ClickTracker() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest("a");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const params = { link_url: href, page_path: window.location.pathname };

      if (href.startsWith("tel:")) {
        sendGAEvent("event", "click_call", params);
      } else if (href.includes("wa.me")) {
        sendGAEvent("event", "click_whatsapp", params);
      } else if (
        href.includes("maps.app.goo.gl") ||
        href.includes("google.com/maps")
      ) {
        sendGAEvent("event", "click_directions", params);
      } else if (href.startsWith("mailto:")) {
        sendGAEvent("event", "click_email", params);
      }
    };

    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return null;
}