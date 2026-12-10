"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import gsap from "gsap";

export default function FegartPreloader() {
  const [visible, setVisible] = useState(true);
  const overlayRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pencilRef = useRef<SVGSVGElement>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
    }

    setVisible(false);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      exitTimerRef.current = setTimeout(() => setVisible(false), 0);
      return;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline();
      const letters = headingRef.current?.querySelectorAll(
        ".fegart-preloader__letter",
      );
      const heading = headingRef.current;
      const pencil = pencilRef.current;

      if (!letters || !heading || !pencil) {
        return;
      }

      const headingBounds = heading.getBoundingClientRect();

      letters.forEach((letter, index) => {
        const start = index * 0.58;
        const bounds = letter.getBoundingClientRect();
        const left = bounds.left - headingBounds.left;
        const top = bounds.top - headingBounds.top;
        const width = bounds.width;
        const height = bounds.height;
        const outline = letter.querySelector(".fegart-preloader__sketch-line");
        const echo = letter.querySelector(".fegart-preloader__sketch-echo");
        const fill = letter.querySelector(".fegart-preloader__sketch-fill");

        timeline.set(
          pencil,
          {
            x: left + width * 0.12 - 5,
            y: top + height * 0.24 - 36,
            rotation: -5,
            opacity: 1,
            scale: 0.9,
          },
          start,
        );
        timeline.to(
          pencil,
          {
            x: left + width * 0.78 - 5,
            y: top + height * 0.06 - 36,
            rotation: 4,
            duration: 0.2,
            ease: "sine.inOut",
          },
          start,
        );
        timeline.to(
          pencil,
          {
            x: left + width * 0.8 - 5,
            y: top + height * 0.76 - 36,
            rotation: -7,
            duration: 0.2,
            ease: "sine.inOut",
          },
          start + 0.2,
        );
        timeline.to(
          pencil,
          {
            x: left + width * 0.18 - 5,
            y: top + height * 0.82 - 36,
            rotation: 2,
            duration: 0.18,
            ease: "sine.inOut",
          },
          start + 0.4,
        );
        timeline.to(pencil, { opacity: 0, duration: 0.08 }, start + 0.54);

        if (outline) {
          timeline.to(
            outline,
            { strokeDashoffset: 0, duration: 0.62, ease: "none" },
            start,
          );
        }

        if (echo) {
          timeline.to(
            echo,
            { strokeDashoffset: 0, duration: 0.72, opacity: 0.62, ease: "none" },
            start + 0.04,
          );
        }

        if (fill) {
          timeline.to(fill, { opacity: 1, duration: 0.2 }, start + 0.56);
        }
      });
    }, overlayRef);

    exitTimerRef.current = setTimeout(dismiss, 6500);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      context.revert();
      window.removeEventListener("keydown", handleKeyDown);
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          ref={overlayRef}
          className="fegart-preloader"
          role="status"
          aria-label="Loading FEGART"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="fegart-preloader__paint" aria-hidden="true" />

          <div className="fegart-preloader__brand">
            <motion.div
              className="fegart-preloader__logo"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }}
            >
              <Image
                src="/fegart-logo-2.png"
                alt="FEGART logo"
                width={800}
                height={800}
                priority
              />
            </motion.div>

            <h1 ref={headingRef} className="fegart-preloader__wordmark" aria-label="FEGART">
              <svg
                ref={pencilRef}
                className="fegart-preloader__pencil"
                viewBox="0 0 40 40"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="m5 32 20-24 7 6-20 24-8 1z"
                  fill="#b9895d"
                  stroke="#ead6bd"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <path d="m5 32 7 6-8 1z" fill="#e1d2c0" />
                <path d="m4 39 2-6 4 4z" fill="#292322" />
                <path d="m25 8 4-5 7 6-4 5z" fill="#a91623" />
                <path
                  d="m10 31 16-19"
                  fill="none"
                  stroke="#f4e3cd"
                  strokeWidth="1"
                  opacity=".8"
                />
              </svg>
              {"FEGART".split("").map((letter, index) => (
                <span
                  className="fegart-preloader__letter"
                  aria-hidden="true"
                  key={`${letter}-${index}`}
                >
                  <svg viewBox="0 0 85 140" focusable="false">
                    <text
                      className="fegart-preloader__sketch-line"
                      x="42.5"
                      y="110"
                      textAnchor="middle"
                    >
                      {letter}
                    </text>
                    <text
                      className="fegart-preloader__sketch-echo"
                      x="43.5"
                      y="111"
                      textAnchor="middle"
                    >
                      {letter}
                    </text>
                    <text
                      className="fegart-preloader__sketch-fill"
                      x="42.5"
                      y="110"
                      textAnchor="middle"
                    >
                      {letter}
                    </text>
                  </svg>
                </span>
              ))}
            </h1>

            <p className="fegart-preloader__tagline">
              <span>ART</span>
              <i aria-hidden="true">•</i>
              <span>EXPRESSION</span>
              <i aria-hidden="true">•</i>
              <span>IMPACT</span>
            </p>
          </div>

          <div className="fegart-preloader__loading" aria-hidden="true">
            <svg viewBox="0 0 64 64" className="fegart-preloader__spinner">
              <circle
                className="fegart-preloader__spinner-track"
                cx="32"
                cy="32"
                r="27"
              />
              <circle
                className="fegart-preloader__spinner-arc"
                cx="32"
                cy="32"
                r="27"
              />
            </svg>
            <span>Loading Art...</span>
          </div>

          <motion.button
            type="button"
            className="fegart-preloader__skip"
            onClick={dismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            aria-label="Skip loading animation"
          >
            Skip
          </motion.button>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
