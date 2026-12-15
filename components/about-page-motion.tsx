"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";

export function AboutPageMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;

    if (!root || reduceMotion) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const sections = root.querySelectorAll<HTMLElement>(
        ".about-page__motion-section",
      );

      sections.forEach((section) => {
        const items = section.querySelectorAll<HTMLElement>(
          ".about-page__motion-item",
        );

        gsap.fromTo(
          items,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 78%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <div className="about-page__motion-root" ref={rootRef}>
      {children}
    </div>
  );
}

export function AboutPageImage({ alt, src }: { alt: string; src: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="about-page__intro-image"
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { scale: 1.035 }}
    >
      <Image
        alt={alt}
        className="about-page__intro-art"
        fill
        sizes="(max-width: 900px) 100vw, 48vw"
        src={src}
      />
    </motion.div>
  );
}
