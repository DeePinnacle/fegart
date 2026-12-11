"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const steps = [
  {
    number: "01",
    title: "Share your idea",
    description:
      "Send an inquiry with your concept, preferred medium, size, and timeframe.",
  },
  {
    number: "02",
    title: "Review the brief",
    description:
      "FEGART reviews your inquiry and follows up to discuss the concept and requirements.",
  },
  {
    number: "03",
    title: "Agree on the scope",
    description:
      "Receive an individual quotation and estimated timeline based on the work and delivery needs.",
  },
  {
    number: "04",
    title: "Confirm and begin",
    description:
      "Work begins only after you accept the quotation and pay the required deposit.",
  },
  {
    number: "05",
    title: "Create and deliver",
    description:
      "Receive updates at agreed milestones, then settle the final balance before delivery.",
  },
] as const;

export default function HowWeWork() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="how-we-work-title"
      className="bg-[#100607] bg-[radial-gradient(ellipse_at_86%_28%,rgba(184,15,45,0.18),transparent_34%)] px-0 py-20 text-[#f8f3ed] sm:py-24 lg:py-32"
      id="how-we-work"
    >
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1560px] sm:w-[calc(100%-3rem)]">
        <motion.header
          className="mb-12 grid gap-8 border-b border-[#f8f3ed]/20 pb-9 md:mb-14 md:grid-cols-2 md:items-end md:gap-12 md:pb-12"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          transition={{ duration: reduceMotion ? 0 : 0.75, ease: "easeOut" }}
          viewport={{ amount: 0.35, once: true }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        >
          <div>
            <p className="mb-5 flex items-center gap-3 text-[0.68rem] tracking-[0.2em] text-[#f8f3ed]/65 uppercase">
              <span>FEGART</span>
              <span aria-hidden="true" className="h-px w-9 bg-[#e1556b]" />
              <span>The process</span>
            </p>
            <h2
              className="font-serif text-[clamp(3.2rem,7.3vw,7.4rem)] leading-[0.95] font-normal tracking-[-0.07em]"
              id="how-we-work-title"
            >
              How we <em className="text-[#e1556b]">work</em>
            </h2>
          </div>

          <div className="max-w-xl md:justify-self-end">
            <p className="mb-6 text-sm leading-7 text-[#f8f3ed]/75 sm:text-base">
              From first inquiry to delivery, each commission follows a clear,
              agreed process, so you know what to expect at every step.
            </p>
            <a
              className="group inline-flex min-h-11 items-center gap-2 text-sm text-[#f8f3ed] transition-colors hover:text-[#f0a3ae] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a3ae]"
              href="#commission-inquiry"
            >
              Register your interest
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </motion.header>

        <ol className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <motion.li
              className="min-w-0 border-t border-[#f8f3ed]/20 py-5 sm:py-6"
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              key={step.number}
              transition={{
                delay: reduceMotion ? 0 : 0.08 + index * 0.09,
                duration: reduceMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ amount: 0.25, once: true }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            >
              <span className="mb-7 block font-serif text-2xl text-[#e1556b] italic">
                {step.number}
              </span>
              <h3 className="mb-3 text-lg font-medium tracking-tight text-[#f8f3ed]">
                {step.title}
              </h3>
              <p className="text-sm leading-7 text-[#f8f3ed]/70">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
