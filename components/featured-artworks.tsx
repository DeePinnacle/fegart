"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";

const featuredWorks = [
  {
    id: "featured-work-01",
    image: "/Hb-Abubakar.png",
    title: "Featured artwork 01",
    category: "Pencil Artwork",
    medium: "Medium to be added",
    year: "Year to be added",
    dimensions: "Dimensions to be added",
  },
  {
    id: "featured-work-02",
    image: "/lantern.png",
    title: "Featured artwork 02",
    category: "Category to be added",
    medium: "Medium to be added",
    year: "Year to be added",
    dimensions: "Dimensions to be added",
  },
  {
    id: "featured-work-03",
    image: "/steph-curry.png",
    title: "Featured artwork 03",
    category: "Painting",
    medium: "Medium to be added",
    year: "Year to be added",
    dimensions: "Dimensions to be added",
  },
];

export default function FeaturedArtworks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isPaused = isHovered || isFocused || isPausedByUser;
  const activeWork = featuredWorks[activeIndex];

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () => setReduceMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reduceMotion || isPaused) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % featuredWorks.length);
    }, 7000);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, isPaused, reduceMotion]);

  useEffect(() => {
    const section = sectionRef.current;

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
        ".featured-artworks__intro",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.75, ease: "power3.out" },
      );
      timeline.fromTo(
        ".featured-artworks__stage",
        { clipPath: "inset(0 0 0 8%)", opacity: 0 },
        {
          clipPath: "inset(0 0 0 0%)",
          opacity: 1,
          duration: 1.1,
          ease: "power3.inOut",
        },
        0.14,
      );
      timeline.fromTo(
        ".featured-artworks__details",
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.75, ease: "power2.out" },
        0.34,
      );
    }, section);

    return () => context.revert();
  }, [reduceMotion]);

  const showPrevious = () => {
    setActiveIndex((index) =>
      index === 0 ? featuredWorks.length - 1 : index - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % featuredWorks.length);
  };

  const handleBlur = (event: React.FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      setIsFocused(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="featured-artworks"
      aria-labelledby="featured-artworks-title"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={handleBlur}
    >
      <div className="featured-artworks__inner">
        <header className="featured-artworks__intro">
          <p className="featured-artworks__eyebrow">
            <span>FEGART</span>
            <span aria-hidden="true" />
            <span>Featured collection</span>
          </p>
          <h2 id="featured-artworks-title">
            Featured <em>artworks</em>
          </h2>
        </header>

        <div
          className="featured-artworks__carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured artwork"
        >
          <div className="featured-artworks__stage">
            <AnimatePresence initial={false} mode="wait">
              <motion.figure
                key={activeWork.id}
                className="featured-artworks__image-frame"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, scale: 0.97, clipPath: "inset(4% 0 0 0)" }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  clipPath: "inset(0% 0% 0% 0%)",
                }}
                exit={
                  reduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 1.025, clipPath: "inset(0 0 8% 0)" }
                }
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={activeWork.image}
                  alt={`${activeWork.title} placeholder image`}
                  className="featured-artworks__image"
                  fill
                  sizes="(max-width: 800px) 100vw, 62vw"
                />
                <figcaption className="featured-artworks__image-caption">
                  <span>{activeWork.title}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <span className="featured-artworks__frame-index" aria-hidden="true">
              0{activeIndex + 1}
            </span>
          </div>

          <div className="featured-artworks__details">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`${activeWork.id}-details`}
                className="featured-artworks__copy"
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  ease: "easeOut",
                }}
              >
                <p className="featured-artworks__category">
                  {activeWork.category}
                </p>
                <h3>{activeWork.title}</h3>
                <dl className="featured-artworks__metadata">
                  <div>
                    <dt>Medium</dt>
                    <dd>{activeWork.medium}</dd>
                  </div>
                  <div>
                    <dt>Year</dt>
                    <dd>{activeWork.year}</dd>
                  </div>
                  <div>
                    <dt>Dimensions</dt>
                    <dd>{activeWork.dimensions}</dd>
                  </div>
                </dl>
              </motion.div>
            </AnimatePresence>

            <div className="featured-artworks__footer">
              <div
                className="featured-artworks__pagination"
                role="group"
                aria-label="Choose featured artwork"
              >
                {featuredWorks.map((work, index) => (
                  <button
                    aria-label={`Show ${work.title}`}
                    aria-pressed={activeIndex === index}
                    className={
                      activeIndex === index
                        ? "featured-artworks__dot is-active"
                        : "featured-artworks__dot"
                    }
                    key={work.id}
                    onClick={() => setActiveIndex(index)}
                    type="button"
                  >
                    <span />
                  </button>
                ))}
              </div>

              <div className="featured-artworks__controls">
                {!reduceMotion && (
                  <Button
                    aria-label={
                      isPausedByUser
                        ? "Resume featured artwork rotation"
                        : "Pause featured artwork rotation"
                    }
                    aria-pressed={isPausedByUser}
                    className="featured-artworks__control featured-artworks__pause"
                    onClick={() => setIsPausedByUser((paused) => !paused)}
                    size="icon"
                    type="button"
                    variant="ghost"
                  >
                    {isPausedByUser ? (
                      <Play aria-hidden="true" />
                    ) : (
                      <Pause aria-hidden="true" />
                    )}
                  </Button>
                )}
                <Button
                  aria-label="Previous featured artwork"
                  className="featured-artworks__control"
                  onClick={showPrevious}
                  size="icon-lg"
                  type="button"
                  variant="outline"
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <Button
                  aria-label="Next featured artwork"
                  className="featured-artworks__control"
                  onClick={showNext}
                  size="icon-lg"
                  type="button"
                  variant="outline"
                >
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
            <p
              className="featured-artworks__count"
              aria-live={isPaused ? "polite" : "off"}
              aria-atomic="true"
            >
              0{activeIndex + 1} <span>/ 0{featuredWorks.length}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
