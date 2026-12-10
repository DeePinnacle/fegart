"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { buttonVariants } from "@/components/ui/button";

const contactLink =
  "https://wa.me/2348105690080?text=Hello%20FEGART%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20art.";

export default function ArtistAbout() {
  const sectionRef = useRef<HTMLElement>(null);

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
        ".artist-about__portrait-mask",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.35,
          ease: "power3.inOut",
        },
        0,
      );
      timeline.fromTo(
        ".artist-about__portrait-image",
        { scale: 1.1 },
        { scale: 1, duration: 1.8, ease: "power3.out" },
        0,
      );
      timeline.fromTo(
        ".artist-about__eyebrow",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
        0.18,
      );
      timeline.fromTo(
        ".artist-about__name-inner",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.05,
          stagger: 0.13,
          ease: "power4.out",
        },
        0.24,
      );
      timeline.fromTo(
        ".artist-about__description, .artist-about__journey, .artist-about__cta",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.14,
          ease: "power2.out",
        },
        0.85,
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="artist-about"
      id="about"
      aria-labelledby="artist-about-title"
    >
      <div className="artist-about__inner">
        <figure className="artist-about__portrait">
          <div className="artist-about__portrait-mask">
            <Image
              className="artist-about__portrait-image"
              src="/The-artist.png"
              alt="Portrait of FEGART artist Oghenefegor Harmony Akporero"
              fill
              sizes="(max-width: 900px) 100vw, 52vw"
            />
          </div>
          <figcaption className="artist-about__caption">
            <span>FEGART</span>
            <span>Abuja, FCT, Nigeria</span>
          </figcaption>
        </figure>

        <div className="artist-about__content">
          <p className="artist-about__eyebrow">
            <span>The artist</span>
            <span aria-hidden="true" />
          </p>

          <h2 className="artist-about__name" id="artist-about-title">
            <span className="artist-about__name-line">
              <span className="artist-about__name-inner">Oghenefegor</span>
            </span>
            <span className="artist-about__name-line artist-about__name-line--surname">
              <span className="artist-about__name-inner">Harmony</span>
              <em className="artist-about__name-inner">Akporero</em>
            </span>
          </h2>

          <p className="artist-about__description">
            FEGART is the artistic expression of Oghenefegor Harmony Akporero,
            a contemporary artist whose work explores African culture, colour
            theory and emotional depth. Through bold visuals and expressive
            textures, she brings powerful stories and identities to life.
          </p>

          <p className="artist-about__journey">
            Her art is a journey of identity, emotion and human experience — a
            celebration of culture, creativity and the beauty of being.
          </p>

          <a
            className={buttonVariants({
              variant: "outline",
              className: "artist-about__cta",
            })}
            href={contactLink}
            target="_blank"
            rel="noreferrer"
          >
            Connect with the artist
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
