"use client";

import BackgroundVideo from "next-video/background-video";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import homeFilm from "@videos/video-cta-silent.mp4";
import "./closing-video-cta.module.css";

const contactLink =
  "https://wa.me/2348105690080?text=Hello%20FEGART%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20art.";

const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.14,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut",
    },
  },
};

export default function ClosingVideoCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="closing-video-cta-title"
      className="fe-video-cta"
      id="closing-cta"
    >
      <div aria-hidden="true" className="fe-video-cta__background-wrap">
        <BackgroundVideo
          autoPlay={reduceMotion !== true}
          className="fe-video-cta__background"
          loop
          muted
          playsInline
          src={homeFilm}
        />
      </div>
      <div aria-hidden="true" className="fe-video-cta__overlay" />
      <div className="fe-video-cta__inner">
        <motion.div
          className="fe-video-cta__content"
          initial={reduceMotion ? false : "hidden"}
          variants={contentVariants}
          viewport={{ amount: 0.35, once: true }}
          whileInView={reduceMotion ? undefined : "visible"}
        >
          <motion.p className="fe-video-cta__eyebrow" variants={itemVariants}>
            A closer look at FEGART
          </motion.p>
          <motion.h2
            className="fe-video-cta__title"
            id="closing-video-cta-title"
            variants={itemVariants}
          >
            Art, identity,
            <br />
            <em>in motion.</em>
          </motion.h2>
          <motion.p className="fe-video-cta__description" variants={itemVariants}>
            For a conversation about the work, an exhibition invitation, or a
            collaboration, reach out to FEGART directly.
          </motion.p>
          <motion.a
            className="fe-video-cta__contact"
            href={contactLink}
            rel="noreferrer"
            target="_blank"
            variants={itemVariants}
          >
            <FaWhatsapp aria-hidden="true" />
            Contact FEGART on WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
