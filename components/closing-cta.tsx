"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const contactLink =
  "https://wa.me/2348105690080?text=Hello%20FEGART%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20art.";

export default function ClosingCta() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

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
          start: "top 75%",
          once: true,
        },
      });

      timeline.fromTo(
        ".closing-cta__line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: "power3.inOut",
        },
      );
      timeline.fromTo(
        ".closing-cta__word",
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 1.15,
          stagger: 0.11,
          ease: "power4.out",
        },
        0.12,
      );
      timeline.fromTo(
        ".closing-cta__details",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
        },
        0.72,
      );
    }, section);

    return () => context.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="closing-cta-title"
      className="closing-cta relative isolate min-h-screen overflow-hidden text-[#f8f3ed]"
      id="closing-cta"
    >
      <div className="relative mx-auto flex min-h-screen w-[min(100%-3rem,1560px)] items-center py-24 sm:w-[min(100%-4rem,1560px)] lg:py-32">
        <motion.div
          className="w-full"
          initial={reduceMotion ? false : { opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ amount: 0.2, once: true }}
          whileInView={reduceMotion ? undefined : { opacity: 1 }}
        >
          <div
            aria-hidden="true"
            className="closing-cta__line mb-8 h-px origin-left bg-white/25 sm:mb-10"
          />

          <p className="closing-cta__details mb-6 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#e1556b] sm:mb-8">
            Art, identity and emotion
          </p>

          <h2
            className="max-w-[14ch] text-[clamp(4rem,13.5vw,13rem)] font-medium leading-[0.78] tracking-[-0.075em]"
            id="closing-cta-title"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="closing-cta__word block">Let&apos;s make</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="closing-cta__word block text-[#e1556b]">
                something
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="closing-cta__word block">unforgettable.</span>
            </span>
          </h2>

          <div className="mt-10 flex flex-col gap-7 border-t border-white/20 pt-7 sm:mt-14 sm:flex-row sm:items-end sm:justify-between sm:gap-10 sm:pt-8">
            <p className="closing-cta__details max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              Start a conversation about a commission, exhibition, or
              collaboration with FEGART.
            </p>

            <div className="closing-cta__details flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex min-h-14 items-center justify-center gap-3 border border-[#b80f2d] bg-[#b80f2d] px-6 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-[#d35468] hover:bg-[#d35468] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed]"
                href={contactLink}
                rel="noreferrer"
                target="_blank"
              >
                <FaWhatsapp aria-hidden="true" className="size-5" />
                Contact on WhatsApp
              </a>
              <a
                className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/35 px-6 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#100607] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed]"
                href="#artwork"
              >
                Explore the work
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
