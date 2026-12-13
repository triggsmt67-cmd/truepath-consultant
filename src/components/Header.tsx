"use client";

import Link from "@/components/SiteLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Button from "@/components/Button";
import { useLeadDrawer } from "@/context/LeadDrawerContext";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "./Navigation";

const callToActionLabel = "Request a 15-Minute Call";

const callClass = "hidden lg:inline-flex cursor-pointer items-center gap-3 rounded-md border border-current/50 px-5 py-3 text-sm font-medium transition-colors hover:border-primary hover:text-primary";

export default function Header({ overHero = false }: { overHero?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [pastIntro, setPastIntro] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openDrawer } = useLeadDrawer();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);
  const path = usePathname();
  const onImage = overHero && !isMobileMenuOpen && !isScrolled;
  const showQuickCall = pastIntro && !isMobileMenuOpen && (
    path.startsWith("/services/") || path.startsWith("/insights/") ||
    path === "/work" || path === "/marketing-audit" || path === "/missoula"
  );

  useFocusTrap(mobileMenuRef, isMobileMenuOpen, closeMobileMenu);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setPastIntro(window.scrollY > window.innerHeight * .8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Close the overlay if rotation or resizing restores desktop navigation.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", closeMobileMenu);
    return () => desktop.removeEventListener("change", closeMobileMenu);
  }, [isMobileMenuOpen, closeMobileMenu]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b border-transparent ${
          onImage
            ? "border-white/15 text-white py-4 md:py-6"
            : isScrolled || isMobileMenuOpen ? "bg-background/95 backdrop-blur-md border-muted-border py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-6 xl:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group hover:opacity-80 transition-opacity" onClick={() => setIsMobileMenuOpen(false)}>
            <span className="relative shrink-0 transition-transform group-hover:scale-105">
              <span aria-hidden="true" className="absolute left-[8%] top-[7%] w-[84%] aspect-square -rotate-45 rounded-full rounded-bl-[14%] bg-foreground" />
              <Image src="/images/logo.png" alt="" width={32} height={39} className="relative w-8 h-auto" />
            </span>
            <span className={`font-serif text-xl md:text-2xl font-medium tracking-tight ${showQuickCall ? "max-[425px]:text-lg max-[390px]:sr-only" : ""}`}>True Path Digital.</span>
          </Link>
          
          {/* Desktop Nav */}
          <nav aria-label="Main" className="hidden lg:block">
            <Navigation key={path} />
          </nav>

          {/* Desktop CTA */}
          {path === "/" ? (
            <Link href="/#contact" className={callClass}>
              {callToActionLabel} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          ) : (
            <button type="button" onClick={openDrawer} aria-haspopup="dialog" className={callClass}>
              {callToActionLabel} <ArrowUpRight size={17} aria-hidden="true" />
            </button>
          )}

          {showQuickCall && (
            <button
              type="button"
              onClick={openDrawer}
              aria-haspopup="dialog"
              aria-label="Request a call with Trevor for 15 minutes"
              className="ml-auto mr-3 min-h-11 shrink-0 rounded-md border border-primary/60 px-3 text-sm font-medium text-primary active:bg-primary/10 lg:hidden"
            >
              Request a call
            </button>
          )}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 -mr-2 transition-colors hover:text-primary"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 overflow-y-auto bg-background pt-20"
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="flex flex-col px-6 py-8"
            >
              <Navigation onNavigate={closeMobileMenu} />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6"
              >
                <Button
                  variant="primary"
                  className="w-full justify-center"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openDrawer();
                  }}
                >
                  {callToActionLabel}
                </Button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
