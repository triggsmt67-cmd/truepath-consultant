"use client";

import { useLeadDrawer } from "@/context/LeadDrawerContext";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { inquiryTopic } from "@/lib/inquiry-topics";
import InquiryForm from "./InquiryForm";

export default function LeadDrawer() {
  const { isOpen, closeDrawer } = useLeadDrawer();
  const dialogRef = useRef<HTMLDivElement>(null);
  const { label, prompt } = inquiryTopic(usePathname());
  useFocusTrap(dialogRef, isOpen, closeDrawer);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className="request-backdrop fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-drawer-title"
        aria-describedby="lead-drawer-description"
        className="request-panel fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col border-l border-muted-border bg-background shadow-2xl"
      >
        <div className="twilight flex items-center justify-between gap-3 border-b border-muted-border p-6 sm:px-9">
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-primary">{label}</p>
            <h2 id="lead-drawer-title" className="font-serif text-[clamp(1.55rem,6vw,2rem)] leading-tight tracking-tight">Request a 15-minute call</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close request form"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-muted-border text-muted-text transition-colors hover:border-primary hover:text-primary"
          >
            <X size={19} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-9">
          <p id="lead-drawer-description" className="mb-7 leading-relaxed text-muted-text">
            Tell me what’s happening. I’ll email you to set up a time to talk it through.
          </p>
          <InquiryForm source="drawer" topic={label} prompt={prompt} onClose={closeDrawer} />
        </div>
      </div>
    </>
  );
}
