"use client";

import { useEffect, type RefObject } from "react";

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "details > summary",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function useFocusTrap(
  containerRef: RefObject<HTMLElement | null>,
  isActive: boolean,
  onEscape: () => void,
  toggleRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const container = containerRef.current;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const toggle = toggleRef?.current;
    function available() {
      return Array.from(container!.querySelectorAll<HTMLElement>(focusableSelector))
        .filter(element => element.tabIndex >= 0 && element.getClientRects().length > 0);
    }
    const animationFrame = requestAnimationFrame(() => {
      available()[0]?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onEscape();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = available();
      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      // The mobile close button sits in the header, just outside the overlay.
      if (toggle && toggle.getClientRects().length) focusableElements.unshift(toggle);
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(animationFrame);
      document.removeEventListener("keydown", handleKeyDown);
      (toggle ?? previouslyFocused)?.focus({ preventScroll: true });
    };
  }, [containerRef, isActive, onEscape, toggleRef]);
}
