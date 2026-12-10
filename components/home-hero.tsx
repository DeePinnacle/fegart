"use client";

import Fade from "embla-carousel-fade";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";

const slides = [
  {
    alt: "A sailboat painting against a coral-pink sea",
    title: "Open water",
    imgSrc: "/hero-image-01.jpg"
  },
  {
    alt: "A colorful figurative painting of three people wearing hats",
    title: "A moment in color",
    imgSrc: "/hero-image-02.jpg"
  },
  {
    alt: "A black horse standing beneath a pink sky",
    title: "Quiet strength",
    imgSrc: "/horse-art.jpg"
  },
];

const commissionLink =
  "https://wa.me/2348105690080?text=Hello%20FEGART%2C%20I%27d%20like%20to%20ask%20about%20commission%20availability.";
const bookingLink =
  "https://wa.me/2348105690080?text=Hello%20FEGART%2C%20I%27d%20like%20to%20book%20a%20session.";

const menuLinks = [
  { href: "#artwork", label: "Artworks" },
  { href: "#about", label: "About" },
  { href: commissionLink, label: "Commissions", external: true },
  { href: "tel:+2348105690080", label: "Contact" },
];

export default function HomeHero() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 48 },
    [Fade()],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!emblaApi) return;

    const updateSelectedIndex = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    updateSelectedIndex();
    emblaApi.on("select", updateSelectedIndex);
    return () => {
      emblaApi.off("select", updateSelectedIndex);
    };
  }, [emblaApi]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!emblaApi || paused || reducedMotion) return;

    const timer = window.setTimeout(() => emblaApi.scrollNext(), 6200);
    return () => window.clearTimeout(timer);
  }, [emblaApi, paused, reducedMotion, selectedIndex]);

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
        (document.activeElement === first || !panel.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !panel.contains(document.activeElement))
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
    <section
      className="home-hero"
      id="home"
      aria-label="FEGART homepage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setPaused(false);
        }
      }}
    >
      <div
        className="home-hero__artwork"
        id="hero-artwork"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured gallery views"
      >
        <div className="home-hero__carousel-viewport" ref={emblaRef}>
          <div className="home-hero__carousel-track">
            {slides.map((slide, index) => (
              <div
                aria-hidden={selectedIndex !== index}
                aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
                aria-roledescription="slide"
                className={`home-hero__slide${selectedIndex === index ? " is-selected" : ""}`}
                key={slide.title}
              >
                <Image
                  alt={slide.alt}
                  className="home-hero__image"
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  src={slide.imgSrc}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <header className="home-hero__navigation">
        <Link className="home-hero__brand" href="#home" aria-label="FEGART home">
          FEGART
        </Link>

        <nav className="home-hero__links" aria-label="Main navigation">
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
            href={bookingLink}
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

      <div className="home-hero__content" id="about">
        <p className="home-hero__eyebrow">
          <span>FEGART STUDIO</span>
          <span>Art in motion</span>
        </p>

        <h1 className="home-hero__heading">
          <span>Make room</span>
          <span>for</span>
          <em>feeling.</em>
        </h1>

        <p className="home-hero__description">
          Original paintings and thoughtful commissions, made to bring a little
          more feeling into the spaces you call yours.
        </p>

        <div className="home-hero__hero-actions">
          <Link
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className: "home-hero__cta",
            })}
            href="#artwork"
          >
            Explore the collection
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            className="home-hero__secondary-cta"
            href={commissionLink}
            rel="noreferrer"
            target="_blank"
          >
            Commission a piece
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className="home-hero__collection">
          <div className="home-hero__thumbnails" role="group" aria-label="Choose a featured artwork">
            {slides.map((slide, index) => (
              <button
                aria-label={`Show ${slide.title}`}
                aria-pressed={selectedIndex === index}
                className={`home-hero__thumbnail${selectedIndex === index ? " is-selected" : ""}`}
                key={slide.title}
                onClick={() => emblaApi?.scrollTo(index)}
                type="button"
              >
                <Image
                  alt=""
                  className="home-hero__thumbnail-image"
                  fill
                  sizes="(max-width: 820px) 15vw, 4vw"
                  src={slide.imgSrc}
                />
              </button>
            ))}
          </div>
          <p className="home-hero__collection-note">
            <span>Curated for living</span>
            <span>Originals &amp; commissions</span>
          </p>
        </div>
      </div>

      <div className="home-hero__carousel-footer">
        <div className="home-hero__caption" aria-live="off">
          <span>Selected artwork</span>
          <p>{slides[selectedIndex].title}</p>
        </div>

        <div className="home-hero__controls">
          <span
            className="home-hero__count"
            aria-label={`Slide ${selectedIndex + 1} of ${slides.length}`}
          >
            {String(selectedIndex + 1).padStart(2, "0")}
            <span aria-hidden="true"> / </span>
            {String(slides.length).padStart(2, "0")}
          </span>
          <Button
            aria-label="Show previous image"
            className="home-hero__arrow"
            onClick={() => emblaApi?.scrollPrev()}
            size="icon"
            variant="outline"
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <Button
            aria-label="Show next image"
            className="home-hero__arrow"
            onClick={() => emblaApi?.scrollNext()}
            size="icon"
            variant="outline"
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>

      <a className="home-hero__scroll" href="#artwork">
        <span>Scroll to explore</span>
        <ArrowDown aria-hidden="true" />
      </a>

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
              <span className="home-hero__brand">FEGART</span>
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
            <nav className="home-hero__menu-links" aria-label="Mobile navigation">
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
    </section>
  );
}
