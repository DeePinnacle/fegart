"use client";

import Fade from "embla-carousel-fade";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { contactMessages, createWhatsAppLink } from "@/config/contact";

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

export default function HomeHero() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, duration: 48 },
    [Fade()],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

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
            href={createWhatsAppLink(contactMessages.commission)}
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

    </section>
  );
}
