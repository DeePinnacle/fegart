"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  contactMessages,
  createWhatsAppLink,
} from "@/config/contact";

const menuLinks = [
  { href: "/works", label: "Works" },
  { href: "/about", label: "About" },
  {
    href: createWhatsAppLink(contactMessages.commission),
    label: "Commissions",
    external: true,
  },
  { href: "/contact", label: "Contact" },
];

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const panel = menuPanelRef.current;
    if (!panel) return;

    const menuToggle = menuToggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusableElements = () =>
      Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

    focusableElements()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = focusableElements();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!first || !last) {
        event.preventDefault();
        panel.focus();
      } else if (
        event.shiftKey &&
        (document.activeElement === first ||
          !panel.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !panel.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuToggle?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="home-hero__navigation">
        <Link
          aria-label="FEGART home"
          className="home-hero__brand"
          href="/#home"
        >
          <Image
            alt=""
            height={64}
            priority
            sizes="(max-width: 820px) 128px, 164px"
            src="/fegart-logo-2.png"
            width={164}
          />
        </Link>

        <nav aria-label="Main navigation" className="home-hero__links">
          {menuLinks.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              rel={item.external ? "noreferrer" : undefined}
              target={item.external ? "_blank" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="home-hero__actions">
          <Link
            className={buttonVariants({
              variant: "outline",
              className: "home-hero__booking",
            })}
            href={createWhatsAppLink(contactMessages.booking)}
            rel="noreferrer"
            target="_blank"
          >
            Book a session
            <ArrowUpRight aria-hidden="true" />
          </Link>

          <Button
            aria-controls="home-hero-mobile-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="home-hero__menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            ref={menuToggleRef}
            size="icon"
            variant="ghost"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-labelledby="home-hero-menu-title"
            aria-modal="true"
            className="home-hero__menu-overlay"
            exit={{ opacity: 0, y: "-2%" }}
            initial={{ opacity: 0, y: "-2%" }}
            id="home-hero-mobile-menu"
            key="mobile-menu"
            ref={menuPanelRef}
            role="dialog"
            tabIndex={-1}
            transition={{
              duration: reducedMotion ? 0.12 : 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="home-hero__menu-header">
              <Link
                aria-label="FEGART home"
                className="home-hero__brand"
                href="/#home"
                onClick={closeMenu}
              >
                <Image
                  alt=""
                  height={64}
                  sizes="128px"
                  src="/fegart-logo-2.png"
                  width={164}
                />
              </Link>
              <Button
                aria-label="Close menu"
                className="home-hero__menu-close"
                onClick={closeMenu}
                size="icon"
                variant="ghost"
              >
                <X aria-hidden="true" />
              </Button>
            </div>
            <h2 className="sr-only" id="home-hero-menu-title">
              Main navigation
            </h2>
            <nav
              aria-label="Mobile navigation"
              className="home-hero__menu-links"
            >
              {menuLinks.map((item, index) => (
                <Link
                  href={item.href}
                  key={item.label}
                  onClick={closeMenu}
                  rel={item.external ? "noreferrer" : undefined}
                  target={item.external ? "_blank" : undefined}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">0{index + 1}</span>
                </Link>
              ))}
            </nav>
            <p className="home-hero__menu-footer">Art, identity and emotion</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
