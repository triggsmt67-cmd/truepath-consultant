"use client";

import { useEffect, useState } from "react";

type Mode = "" | "example" | "live" | "trial";

// If availability can't be confirmed, keep the sample and manual link tools usable.
export function useReviewMode() {
  const [mode, setMode] = useState<Mode>("");
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let active = true;
    fetch("/api/review-comparison", { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (active) setMode(data?.mode === "live" || data?.mode === "trial" ? data.mode : "example");
      })
      .catch(() => {
        if (active) setMode("example");
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);
  return mode;
}
