"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Paperclip,
} from "lucide-react";

const whatsappNumber = "2348105690080";
const commissionDisclaimer =
  "Submitting an inquiry does not mean a commission has been accepted. Work begins only after the quotation is accepted and the required deposit is paid.";

const serviceFilters = [
  { id: "all", label: "All services" },
  { id: "portraits", label: "Portraits" },
  { id: "painting", label: "Custom painting" },
  { id: "abstract", label: "Abstract" },
  { id: "digital", label: "Digital art" },
  { id: "other", label: "Other" },
] as const;

type ServiceFilter = (typeof serviceFilters)[number]["id"];
type ServiceGroup = Exclude<ServiceFilter, "all">;

const services: {
  id: string;
  index: string;
  group: ServiceGroup;
  category: string;
  title: string;
  description: string;
  visual: string;
  image: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  imagePosition: string;
}[] = [
  {
    id: "individual-portrait",
    index: "01",
    group: "portraits",
    category: "Portraits",
    title: "Individual",
    description: "A personal portrait created around your idea.",
    visual: "portrait",
    image: "/man-biro-art.png",
    imageAlt: "Detailed biro portrait of a man with curly hair.",
    imageFit: "contain",
    imagePosition: "center 38%",
  },
  {
    id: "couple-portrait",
    index: "02",
    group: "portraits",
    category: "Portraits",
    title: "Couple",
    description: "A portrait commission for two people.",
    visual: "couple",
    image: "/family-portrait.png",
    imageAlt: "Black and white family portrait of a couple with their child.",
    imageFit: "contain",
    imagePosition: "center 42%",
  },
  {
    id: "family-portrait",
    index: "03",
    group: "portraits",
    category: "Portraits",
    title: "Family",
    description: "Bring a family portrait concept to the artist.",
    visual: "family",
    image: "/family-portrait.png",
    imageAlt: "Black and white family portrait of a couple with their child.",
    imageFit: "contain",
    imagePosition: "center 42%",
  },
  {
    id: "corporate-portrait",
    index: "04",
    group: "portraits",
    category: "Portraits",
    title: "Corporate",
    description: "Portrait commissions for corporate clients.",
    visual: "corporate",
    image: "/Hb-Abubakar.png",
    imageAlt: "Detailed monochrome portrait of a corporate officer.",
    imageFit: "contain",
    imagePosition: "center 38%",
  },
  {
    id: "custom-painting",
    index: "05",
    group: "painting",
    category: "Custom painting",
    title: "Custom paintings",
    description: "Share a concept for a custom painting commission.",
    visual: "painting",
    image: "/Vibrant-Highway.png",
    imageAlt: "Vibrant painted landscape with a highway through green fields.",
    imageFit: "cover",
    imagePosition: "center",
  },
  {
    id: "abstract-artwork",
    index: "06",
    group: "abstract",
    category: "Abstract artwork",
    title: "Abstract artwork",
    description: "Discuss an abstract artwork concept and preferred medium.",
    visual: "abstract",
    image: "/red-black.png",
    imageAlt: "Bold abstract painting in red, blue, black and white.",
    imageFit: "contain",
    imagePosition: "center",
  },
  {
    id: "digital-artwork",
    index: "07",
    group: "digital",
    category: "Digital artwork",
    title: "Digital artwork",
    description: "Digital art is available as a commission medium.",
    visual: "digital",
    image: "/Website_UI_mockup_category_browsing_12e71d71_2K.jpg",
    imageAlt: "Digital archive interface displaying an artwork collection.",
    imageFit: "cover",
    imagePosition: "center",
  },
  {
    id: "other-custom-artwork",
    index: "08",
    group: "other",
    category: "Other custom artwork",
    title: "Other custom artwork",
    description: "Ask about a custom idea outside the listed services.",
    visual: "other",
    image: "/horse-art.jpg",
    imageAlt: "Stylized painting of a horse beneath a pink sky.",
    imageFit: "cover",
    imagePosition: "center 42%",
  },
];

const commissionTypes = [
  "Individual portrait",
  "Couple portrait",
  "Family portrait",
  "Corporate portrait",
  "Custom painting",
  "Abstract artwork",
  "Digital artwork",
  "Other custom artwork",
];

const mediums = [
  "Pencil",
  "Charcoal",
  "Watercolour",
  "Painting",
  "Digital art",
  "Mixed media",
  "Not sure yet",
];

const budgetRanges = [
  "Below ₦50,000",
  "₦50,000–₦100,000",
  "₦100,000–₦250,000",
  "₦250,000–₦500,000",
  "₦500,000+",
  "Not sure yet",
];

const timeframeOptions = [
  "Flexible",
  "Within a few months",
  "More than a few months",
  "Not sure yet",
];

type InquiryDetails = {
  fullName: string;
  email: string;
  phone: string;
  commissionType: string;
  medium: string;
  concept: string;
  size: string;
  budget: string;
  timeframe: string;
  notes: string;
};

const initialDetails: InquiryDetails = {
  fullName: "",
  email: "",
  phone: "",
  commissionType: "",
  medium: "",
  concept: "",
  size: "",
  budget: "",
  timeframe: "",
  notes: "",
};

function getServiceCount(filter: ServiceFilter) {
  if (filter === "all") {
    return services.length;
  }

  return services.filter((service) => service.group === filter).length;
}

export default function CommissionSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>("all");
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [details, setDetails] = useState<InquiryDetails>(initialDetails);
  const [formError, setFormError] = useState("");
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });
  const formRef = useRef<HTMLFormElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const updateControls = () => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    updateControls();
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi]);

  const visibleServices =
    activeFilter === "all"
      ? services
      : services.filter((service) => service.group === activeFilter);
  const gridColumns = Math.min(visibleServices.length, 4);

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.currentTarget;
    setDetails((current) => ({ ...current, [name]: value }));
  };

  const continueToDetails = () => {
    if (formRef.current?.reportValidity()) {
      setFormError("");
      setStep(2);
    }
  };

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");

    if (
      !details.fullName.trim() ||
      !details.email.trim() ||
      !details.commissionType ||
      !details.medium ||
      !details.concept.trim()
    ) {
      setStep(1);
      setFormError("Complete the required fields before continuing to WhatsApp.");
      return;
    }

    const message = [
      "Hello FEGART, I would like to register interest in a future commission.",
      "",
      `Full name: ${details.fullName.trim()}`,
      `Email: ${details.email.trim()}`,
      details.phone.trim() ? `Phone/WhatsApp: ${details.phone.trim()}` : "",
      `Commission type: ${details.commissionType}`,
      `Preferred medium: ${details.medium}`,
      `Concept: ${details.concept.trim()}`,
      details.size.trim() ? `Preferred size: ${details.size.trim()}` : "",
      details.budget ? `Budget range: ${details.budget}` : "",
      details.timeframe ? `Preferred timeframe: ${details.timeframe}` : "",
      details.notes.trim() ? `Additional notes: ${details.notes.trim()}` : "",
      "",
      commissionDisclaimer,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.assign(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    );
  };

  return (
    <section
      aria-labelledby="commission-section-title"
      className="commission-section"
      id="commissions"
    >
      <div className="commission-section__inner">
        <header className="commission-section__intro">
          <p className="commission-section__eyebrow">
            <span>FEGART</span>
            <span aria-hidden="true" />
            <span>Commission studio</span>
          </p>
          <div className="commission-section__heading-row">
            <div>
              <h2 id="commission-section-title">
                Commission an <em>artwork</em>
              </h2>
              <p className="commission-section__description">
                Explore the available commission services and register your
                interest for future availability.
              </p>
            </div>
            <p className="commission-section__status">
              <span aria-hidden="true" />
              Currently closed
            </p>
          </div>
        </header>

        <div className="commission-section__closed-row">
          <p className="commission-section__closed-note">
            Commissions are currently closed. You can still send an inquiry to
            ask about future availability.
          </p>
          <a className="commission-section__jump-link" href="#commission-inquiry">
            Register interest
            <ArrowDown aria-hidden="true" />
          </a>
        </div>

        <div className="commission-section__toolbar">
          <div
            aria-label="Filter commission services"
            className="commission-section__viewport"
            ref={viewportRef}
            role="group"
          >
            <div className="commission-section__track">
              {serviceFilters.map((filter, index) => {
                const count = getServiceCount(filter.id);

                return (
                  <div className="commission-section__slide" key={filter.id}>
                    <button
                      aria-label={`${filter.label}: ${count} services`}
                      aria-pressed={activeFilter === filter.id}
                      className={
                        activeFilter === filter.id
                          ? "commission-section__filter is-active"
                          : "commission-section__filter"
                      }
                      onClick={() => {
                        setActiveFilter(filter.id);
                        emblaApi?.scrollTo(index);
                      }}
                      type="button"
                    >
                      <span>{filter.label}</span>
                      <span aria-hidden="true" className="commission-section__filter-count">
                        {count.toString().padStart(2, "0")}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="commission-section__controls">
            <button
              aria-label="Scroll commission services left"
              className="commission-section__arrow"
              disabled={!canScrollPrev}
              onClick={() => emblaApi?.scrollPrev()}
              type="button"
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              aria-label="Scroll commission services right"
              className="commission-section__arrow"
              disabled={!canScrollNext}
              onClick={() => emblaApi?.scrollNext()}
              type="button"
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="commission-section__result-count" aria-live="polite">
          {visibleServices.length.toString().padStart(2, "0")} services
        </p>

        <ul
          className={`commission-section__grid commission-section__grid--columns-${gridColumns}`}
        >
          <AnimatePresence initial={!reduceMotion} mode="popLayout">
            {visibleServices.map((service, index) => (
              <motion.li
                className={`commission-section__item commission-section__item--${service.visual}`}
                exit={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 0,
                        y: -14,
                        scale: 0.985,
                        transition: { duration: 0.22 },
                      }
                }
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 24, scale: 0.985 }
                }
                key={service.id}
                viewport={{ once: true, amount: 0.18 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.52,
                  delay: reduceMotion ? 0 : index * 0.065,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <article className="commission-section__service-card">
                  <div
                    className={`commission-section__visual commission-section__visual--${service.visual}`}
                  >
                    <Image
                      alt={service.imageAlt}
                      className={`commission-section__visual-image commission-section__visual-image--${service.imageFit}`}
                      fill
                      style={{ objectPosition: service.imagePosition }}
                      sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 25vw"
                      src={service.image}
                    />
                    <span className="commission-section__visual-index">
                      {service.index}
                    </span>
                  </div>
                  <div className="commission-section__service-copy">
                    <p>{service.category}</p>
                    <h3>{service.title}</h3>
                    <span>{service.description}</span>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="commission-section__inquiry" id="commission-inquiry">
          <div className="commission-section__inquiry-intro">
            <p className="commission-section__form-eyebrow">Register interest</p>
            <h3>
              Tell us about your <em>idea</em>
            </h3>
            <p>
              Share a few details, then review your message in WhatsApp before
              sending it to FEGART.
            </p>
            <ol className="commission-section__steps-note">
              <li>
                <span>01</span>
                Choose the service and describe your concept.
              </li>
              <li>
                <span>02</span>
                Review the details in WhatsApp and tap Send.
              </li>
              <li>
                <span>03</span>
                Attach a reference image directly in the chat if useful.
              </li>
            </ol>
          </div>

          <form
            className="commission-section__form"
            onSubmit={submitInquiry}
            ref={formRef}
          >
            <div className="commission-section__form-header">
              <div aria-label={`Step ${step} of 2`} className="commission-section__step-indicator">
                <span className={step === 1 ? "is-current" : "is-complete"}>
                  01
                </span>
                <i aria-hidden="true" />
                <span className={step === 2 ? "is-current" : ""}>02</span>
              </div>
              <p aria-live="polite">
                {step === 1 ? "Your details and idea" : "Preferences and notes"}
              </p>
            </div>

            {formError && (
              <p className="commission-section__form-error" role="alert">
                {formError}
              </p>
            )}

            <AnimatePresence initial={false} mode="wait">
              {step === 1 ? (
                <motion.fieldset
                  animate={{ opacity: 1, x: 0 }}
                  className="commission-section__fields"
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, x: -12, transition: { duration: 0.18 } }
                  }
                  initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                  key="commission-step-one"
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                >
                  <legend className="commission-section__legend">
                    Start with the essentials
                  </legend>
                  <div className="commission-section__field-grid">
                    <label className="commission-section__field">
                      <span>Full name <b aria-hidden="true">*</b></span>
                      <input
                        autoComplete="name"
                        maxLength={100}
                        name="fullName"
                        onChange={handleFieldChange}
                        required
                        value={details.fullName}
                      />
                    </label>
                    <label className="commission-section__field">
                      <span>Email address <b aria-hidden="true">*</b></span>
                      <input
                        autoComplete="email"
                        maxLength={254}
                        name="email"
                        onChange={handleFieldChange}
                        required
                        type="email"
                        value={details.email}
                      />
                    </label>
                    <label className="commission-section__field">
                      <span>Phone or WhatsApp <small>Optional</small></span>
                      <input
                        autoComplete="tel"
                        maxLength={30}
                        name="phone"
                        onChange={handleFieldChange}
                        type="tel"
                        value={details.phone}
                      />
                    </label>
                    <label className="commission-section__field">
                      <span>Commission type <b aria-hidden="true">*</b></span>
                      <select
                        name="commissionType"
                        onChange={handleFieldChange}
                        required
                        value={details.commissionType}
                      >
                        <option value="">Choose a service</option>
                        {commissionTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="commission-section__field">
                      <span>Preferred medium <b aria-hidden="true">*</b></span>
                      <select
                        name="medium"
                        onChange={handleFieldChange}
                        required
                        value={details.medium}
                      >
                        <option value="">Choose a medium</option>
                        {mediums.map((medium) => (
                          <option key={medium} value={medium}>
                            {medium}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="commission-section__field commission-section__field--wide">
                      <span>Describe your concept <b aria-hidden="true">*</b></span>
                      <textarea
                        maxLength={1200}
                        name="concept"
                        onChange={handleFieldChange}
                        required
                        rows={4}
                        value={details.concept}
                      />
                    </label>
                  </div>
                  <div className="commission-section__form-actions">
                    <span>Required fields are marked with an asterisk.</span>
                    <button
                      className="commission-section__continue"
                      onClick={continueToDetails}
                      type="button"
                    >
                      Continue
                      <ArrowRight aria-hidden="true" />
                    </button>
                  </div>
                </motion.fieldset>
              ) : (
                <motion.fieldset
                  animate={{ opacity: 1, x: 0 }}
                  className="commission-section__fields"
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, x: 12, transition: { duration: 0.18 } }
                  }
                  initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                  key="commission-step-two"
                  transition={{ duration: reduceMotion ? 0 : 0.35 }}
                >
                  <legend className="commission-section__legend">
                    Add any helpful preferences
                  </legend>
                  <div className="commission-section__field-grid">
                    <label className="commission-section__field">
                      <span>Preferred size <small>Optional</small></span>
                      <input
                        maxLength={80}
                        name="size"
                        onChange={handleFieldChange}
                        placeholder="Share a preferred size, if known"
                        value={details.size}
                      />
                    </label>
                    <label className="commission-section__field">
                      <span>Budget range <small>Optional</small></span>
                      <select
                        name="budget"
                        onChange={handleFieldChange}
                        value={details.budget}
                      >
                        <option value="">Choose a range</option>
                        {budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="commission-section__field">
                      <span>Preferred timeframe <small>Optional</small></span>
                      <select
                        name="timeframe"
                        onChange={handleFieldChange}
                        value={details.timeframe}
                      >
                        <option value="">Choose a timeframe</option>
                        {timeframeOptions.map((timeframe) => (
                          <option key={timeframe} value={timeframe}>
                            {timeframe}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="commission-section__field commission-section__field--wide">
                      <span>Additional notes <small>Optional</small></span>
                      <textarea
                        maxLength={600}
                        name="notes"
                        onChange={handleFieldChange}
                        rows={3}
                        value={details.notes}
                      />
                    </label>
                  </div>

                  <p className="commission-section__attachment-note">
                    <Paperclip aria-hidden="true" />
                    If you have a reference image, attach it manually in WhatsApp
                    after the message opens. This website does not upload files.
                  </p>

                  <p className="commission-section__disclaimer">
                    {commissionDisclaimer}
                  </p>

                  <div className="commission-section__form-actions">
                    <button
                      className="commission-section__back"
                      onClick={() => {
                        setFormError("");
                        setStep(1);
                      }}
                      type="button"
                    >
                      <ArrowLeft aria-hidden="true" />
                      Back
                    </button>
                    <button
                      className="commission-section__continue commission-section__continue--send"
                      type="submit"
                    >
                      Continue in WhatsApp
                      <ArrowUpRight aria-hidden="true" />
                    </button>
                  </div>
                  <p className="commission-section__privacy-note">
                    Your details are not stored or sent by this website. WhatsApp
                    opens with a draft; review it and tap Send to share it.
                  </p>
                </motion.fieldset>
              )}
            </AnimatePresence>
          </form>
        </div>

      </div>
    </section>
  );
}
