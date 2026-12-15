"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const faqs = [
  {
    question: "What kind of artwork does FEGART create?",
    answer:
      "FEGART creates drawings and paintings that explore African culture, identity, colour and emotion. The practice includes pencil and other drawing work alongside painting.",
  },
  {
    question: "Where is FEGART based?",
    answer:
      "FEGART is based in Abuja, Federal Capital Territory, Nigeria, and welcomes enquiries from across Nigeria and beyond.",
  },
  {
    question: "Can I request a custom artwork?",
    answer:
      "You can submit an inquiry for a custom artwork. Commissions are currently closed, so inquiries are used to ask about future availability and register interest.",
  },
  {
    question: "What commission services are available?",
    answer:
      "Commission inquiries can cover individual, couple, family and corporate portraits, custom paintings, abstract artwork, digital artwork, and other custom ideas.",
  },
  {
    question: "Does submitting an inquiry confirm a commission?",
    answer:
      "No. Submitting an inquiry does not mean a commission has been accepted. Work begins only after the quotation is accepted and the required deposit is paid.",
  },
  {
    question: "How do I ask about an artwork or exhibition?",
    answer:
      "Use the contact page to send a general inquiry, an exhibition invitation, a collaboration request, or a question about the artwork.",
  },
] as const;

export default function AboutFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-10 border-t border-white/24 lg:mt-0">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        const answerId = `about-faq-answer-${index}`;

        return (
          <div
            className="border-b border-white/24 about-page__motion-item"
            key={faq.question}
          >
            <h3>
              <button
                aria-controls={answerId}
                aria-expanded={isOpen}
                className="flex min-h-20 w-full cursor-pointer items-center gap-4 py-5 text-left font-serif text-xl leading-[1.25] tracking-[-0.025em] text-[#f8f3ed] outline-none transition-colors duration-200 hover:text-[#f0a3ae] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed] sm:text-2xl"
                onClick={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
                type="button"
              >
                <span className="w-8 shrink-0 font-sans text-[0.68rem] font-semibold tracking-[0.12em] text-[#e1556b]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">{faq.question}</span>
                <Plus
                  aria-hidden="true"
                  className={`size-5 shrink-0 text-[#e1556b] transition-transform duration-300 ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                />
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  id={answerId}
                  initial={{ height: 0, opacity: 0 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 pl-12 pr-8 text-sm leading-7 text-white/72 sm:text-base sm:leading-8">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
