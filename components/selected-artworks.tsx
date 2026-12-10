"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";

const artworks = [
  {
    image: "/Vibrant-Highway.png",
    label: "Selected work 01",
  },
  {
    image: "/Vibrant-Palette-Knife-Waterfall-Landscape.png",
    label: "Selected work 02",
  },
  {
    image: "/Naija-President-Tinubu.png",
    label: "Selected work 03",
  },
];

export default function SelectedArtworks() {
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: "center",
    containScroll: false,
    loop: true,
    duration: 40,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const previousIndexRef = useRef(0);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const updateSelectedIndex = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    updateSelectedIndex();
    emblaApi.on("select", updateSelectedIndex);
    emblaApi.on("reInit", updateSelectedIndex);

    return () => {
      emblaApi.off("select", updateSelectedIndex);
      emblaApi.off("reInit", updateSelectedIndex);
    };
  }, [emblaApi]);

  useEffect(() => {
    const section = sectionRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!section || reduceMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          once: true,
        },
      });

      timeline.fromTo(
        ".selected-artworks__intro",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      );
      timeline.fromTo(
        ".selected-artworks__viewport, .selected-artworks__details",
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        },
        0.16,
      );
    }, section);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!emblaApi || previousIndexRef.current === selectedIndex) {
      return;
    }

    previousIndexRef.current = selectedIndex;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const slide = emblaApi.slideNodes()[selectedIndex];
    const image = slide?.querySelector(".selected-artworks__image");
    const copy = detailsRef.current?.querySelectorAll<HTMLElement>(
      "[data-slide-copy]",
    );

    if (reduceMotion || !sectionRef.current || !slide || !image || !copy) {
      return;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline.fromTo(
        image,
        { scale: 1.08, filter: "brightness(0.7)" },
        {
          scale: 1,
          filter: "brightness(1)",
          duration: 0.95,
          ease: "power3.out",
        },
      );
      timeline.fromTo(
        copy,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power2.out",
        },
        0.12,
      );
    }, sectionRef);

    return () => context.revert();
  }, [emblaApi, selectedIndex]);

  return (
    <section
      ref={sectionRef}
      className="selected-artworks"
      id="artwork"
      aria-labelledby="selected-artworks-title"
    >
      <div className="selected-artworks__inner">
        <header className="selected-artworks__intro">
          <p className="selected-artworks__eyebrow">
            <span>FEGART</span>
            <span aria-hidden="true" />
            <span>Selected collection</span>
          </p>
          <h2 id="selected-artworks-title">
            Selected <em>artworks</em>
          </h2>
        </header>

        <div
          className="selected-artworks__layout"
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected artworks"
        >
          <div className="selected-artworks__viewport" ref={viewportRef}>
            <div className="selected-artworks__track">
              {artworks.map((artwork, index) => (
                <div
                  key={artwork.label}
                  className={`selected-artworks__slide${selectedIndex === index ? " is-selected" : ""}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${artwork.label}, ${index + 1} of ${artworks.length}`}
                  aria-hidden={selectedIndex !== index}
                >
                  <figure className="selected-artworks__frame">
                    <Image
                      className="selected-artworks__image"
                      src={artwork.image}
                      alt={`${artwork.label} image placeholder`}
                      fill
                      sizes="(max-width: 900px) 88vw, 64vw"
                    />
                    <figcaption
                      className="selected-artworks__number"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </figcaption>
                    <span
                      className="selected-artworks__image-note"
                      aria-hidden="true"
                    >
                      Artwork image to be added
                    </span>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="selected-artworks__details" ref={detailsRef}>
            <p className="selected-artworks__detail-label" data-slide-copy>
              Current selection
            </p>
            <p className="selected-artworks__count" aria-live="polite">
              <span>0{selectedIndex + 1}</span>
              <span> / 0{artworks.length}</span>
            </p>
            <h3 data-slide-copy>{artworks[selectedIndex].label}</h3>
            <p
              className="selected-artworks__metadata"
              data-slide-copy
            >
              Title, medium, year and dimensions to be added.
            </p>

            <div
              className="selected-artworks__pagination"
              role="group"
              aria-label="Choose selected artwork"
            >
              {artworks.map((artwork, index) => (
                <button
                  aria-label={`Show ${artwork.label}`}
                  aria-pressed={selectedIndex === index}
                  className={
                    selectedIndex === index
                      ? "selected-artworks__pagination-item is-active"
                      : "selected-artworks__pagination-item"
                  }
                  key={artwork.label}
                  onClick={() => emblaApi?.scrollTo(index)}
                  type="button"
                >
                  <span>0{index + 1}</span>
                  <span className="selected-artworks__pagination-track">
                    <span
                      className="selected-artworks__pagination-progress"
                      style={{
                        width: selectedIndex === index ? "100%" : "0%",
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>

            <div className="selected-artworks__controls">
              <span>Drag to explore</span>
              <div>
                <Button
                  aria-label="Previous artwork"
                  className="selected-artworks__arrow"
                  onClick={() => emblaApi?.scrollPrev()}
                  size="icon-lg"
                  type="button"
                  variant="outline"
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <Button
                  aria-label="Next artwork"
                  className="selected-artworks__arrow"
                  onClick={() => emblaApi?.scrollNext()}
                  size="icon-lg"
                  type="button"
                  variant="outline"
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
