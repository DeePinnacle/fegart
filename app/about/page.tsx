import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Heart,
  Lightbulb,
  Palette,
  Pencil,
  Plus,
  ScanEye,
} from "lucide-react";
import ArtistAbout from "@/components/artist-about";
import EditorialHero from "@/components/editorial-hero";
import {
  AboutPageImage,
  AboutPageMotion,
} from "@/components/about-page-motion";

export const metadata: Metadata = {
  title: "About the Artist | FEGART",
  description:
    "Meet Oghenefegor Harmony Akporero, the Abuja-based artist behind FEGART, and explore the ideas and values that shape her work.",
};

const artworks = [
  {
    src: "/Hb-Abubakar.png",
    alt: "Graphite portrait of a uniformed man wearing a cap and medals.",
    label: "Pencil drawing",
    kind: "drawing",
  },
  {
    src: "/family-portrait.png",
    alt: "Framed graphite portrait of a family of three.",
    label: "Pencil portrait",
    kind: "drawing",
  },
  {
    src: "/buses.jpeg",
    alt: "Colorful painting of buses moving along a tree-lined road.",
    label: "Painting",
    kind: "painting",
  },
  {
    src: "/river.jpeg",
    alt: "Landscape painting of a river flowing through a forest.",
    label: "Landscape painting",
    kind: "painting",
  },
] as const;

const values = [
  {
    icon: Palette,
    title: "Culture & identity",
    description:
      "African culture and human experience shape the questions at the heart of the work.",
  },
  {
    icon: Lightbulb,
    title: "Colour & emotion",
    description:
      "Colour theory and emotional depth guide how ideas take visual form.",
  },
  {
    icon: ScanEye,
    title: "Precision & expression",
    description:
      "Careful detail meets an expressive, imaginative approach.",
  },
  {
    icon: Heart,
    title: "Stories that connect",
    description:
      "Each work offers a way to encounter identity and emotion through art.",
  },
] as const;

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

export default function AboutPage() {
  return (
    <main className="about-page">
      <EditorialHero
        actionHref="#about"
        actionLabel="Meet the artist"
        description="Art shaped by African culture, identity and emotional depth."
        imageSrc="/biro-art.png"
        section="The artist"
        title="About the artist"
      />

      <AboutPageMotion>
        <ArtistAbout />

        <section
          aria-labelledby="about-page-intro-title"
          className="about-page__intro about-page__motion-section"
          id="about-me"
        >
          <div className="about-page__intro-copy about-page__motion-item">
            <p className="about-page__eyebrow">
              <span aria-hidden="true" />
              The artist
            </p>
            <h2 id="about-page-intro-title">About Me</h2>
            <p>
              FEGART is the artistic identity of Oghenefegor Harmony Akporero.
              Her work brings precision and creative expression together to
              explore identity, culture and the human experience. Through
              drawing and painting, she gives visual form to emotions and
              ideas.
            </p>
            <Link className="about-page__text-link" href="/works">
              Explore the works
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <figure className="about-page__intro-figure about-page__motion-item">
            <AboutPageImage
              alt="Colorful painting of buses moving along a tree-lined road."
              src="/buses.jpeg"
            />
            <figcaption>A study in colour and movement</figcaption>
          </figure>
        </section>

        <section
          aria-labelledby="about-page-purpose-title"
          className="about-page__purpose about-page__motion-section"
          id="mission-vision-goals"
        >
          <div className="about-page__section-heading about-page__motion-item">
            <p className="about-page__eyebrow">
              <span aria-hidden="true" />
              Direction &amp; purpose
            </p>
            <h2 id="about-page-purpose-title">Mission, Vision &amp; Goals</h2>
          </div>

          <div className="about-page__purpose-grid">
            <article className="about-page__purpose-item about-page__motion-item">
              <span>01</span>
              <h3>Mission</h3>
              <p>
                Explore African culture, colour and emotional depth through art
                that gives ideas and feelings a visual voice.
              </p>
            </article>
            <article className="about-page__purpose-item about-page__motion-item">
              <span>02</span>
              <h3>Vision</h3>
              <p>
                Create expressive work that brings powerful stories and
                identities to life.
              </p>
            </article>
            <article className="about-page__purpose-item about-page__motion-item">
              <span>03</span>
              <h3>Goals</h3>
              <p>
                Continue developing a practice that combines precision and
                creativity, and connects with human experience.
              </p>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="about-page-works-title"
          className="about-page__works about-page__motion-section"
          id="selected-works"
        >
          <div className="about-page__section-heading about-page__motion-item">
            <p className="about-page__eyebrow">
              <span aria-hidden="true" />
              A closer look
            </p>
            <h2 id="about-page-works-title">Selected Works</h2>
          </div>
          <div className="about-page__artworks">
            {artworks.map((artwork, index) => (
              <figure
                className="about-page__artwork about-page__motion-item"
                key={artwork.src}
              >
                <div className="about-page__artwork-image">
                  <Image
                    alt={artwork.alt}
                    className={`about-page__image about-page__image--${artwork.kind}`}
                    fill
                    sizes="(max-width: 700px) 46vw, (max-width: 1000px) 30vw, 20vw"
                    src={artwork.src}
                  />
                </div>
                <figcaption>
                  <span>0{index + 1}</span>
                  {artwork.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="about-page-practice-title"
          className="about-page__practice about-page__motion-section"
          id="creative-practice"
        >
          <div className="about-page__section-heading about-page__motion-item">
            <p className="about-page__eyebrow">
              <span aria-hidden="true" />
              The practice
            </p>
            <h2 id="about-page-practice-title">Drawing &amp; Painting</h2>
          </div>

          <div className="about-page__practice-grid">
            <article className="about-page__practice-medium about-page__motion-item">
              <Pencil aria-hidden="true" />
              <h3>Drawing</h3>
              <p>
                Precision and expressive detail give each portrait and idea its
                own visual presence.
              </p>
            </article>
            <article className="about-page__practice-medium about-page__motion-item">
              <Palette aria-hidden="true" />
              <h3>Painting</h3>
              <p>
                Colour and composition bring stories of culture, identity and
                emotion to life.
              </p>
            </article>
          </div>
        </section>

        <section
          aria-labelledby="about-page-values-title"
          className="about-page__values about-page__motion-section"
          id="creative-values"
        >
          <div className="about-page__section-heading about-page__motion-item">
            <h2 id="about-page-values-title">Creative Values</h2>
          </div>

          <div className="about-page__value-grid">
            {values.map(({ description, icon: Icon, title }, index) => (
              <article
                className="about-page__value about-page__motion-item"
                key={title}
              >
                <span className="about-page__value-number">0{index + 1}</span>
                <Icon aria-hidden="true" className="about-page__value-icon" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="about-page-journey-title"
          className="about-page__journey about-page__motion-section"
          id="creative-journey"
        >
          <figure className="about-page__journey-image about-page__motion-item">
            <Image
              alt="Painting of a sailboat against a coral-pink sea."
              className="about-page__journey-art"
              fill
              sizes="(max-width: 800px) 100vw, 48vw"
              src="/hero-image-01.jpg"
            />
            <figcaption>Art, identity and emotion</figcaption>
          </figure>

          <div className="about-page__journey-copy about-page__motion-item">
            <h2 id="about-page-journey-title">My Creative Journey</h2>
            <p>
              For around 5–10 years, Oghenefegor has continued to develop a
              practice rooted in drawing and painting. Her work brings
              precision and imagination together, exploring African culture,
              identity and emotion. Each new piece extends that exploration,
              turning ideas into visual stories.
            </p>
            <Link className="about-page__text-link" href="/works">
              See selected works
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="about-page-faq-title"
          className="about-page__motion-section scroll-mt-24 bg-[radial-gradient(ellipse_at_92%_10%,rgba(184,15,45,0.14),transparent_34%),#16090a] px-[max(1.5rem,calc((100%-1560px)/2))] py-20 sm:py-24 lg:grid lg:grid-cols-[0.72fr_1.28fr] lg:gap-24 lg:py-32"
          id="frequently-asked-questions"
        >
          <div className="about-page__motion-item lg:self-start">
            <p className="about-page__eyebrow">
              <span aria-hidden="true" />
              Helpful answers
            </p>
            <h2
              className="max-w-[10ch] font-serif text-[clamp(2.7rem,5.6vw,5.8rem)] font-normal leading-[0.96] tracking-[-0.065em]"
              id="about-page-faq-title"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-6 max-w-[30rem] text-base leading-8 text-white/72">
              A few things visitors often ask about FEGART, the artwork, and
              commission inquiries.
            </p>
          </div>

          <div className="mt-10 border-t border-white/24 lg:mt-0">
            {faqs.map((faq, index) => (
              <details
                className="group border-b border-white/24 about-page__motion-item"
                key={faq.question}
              >
                <summary className="flex min-h-20 cursor-pointer list-none items-center gap-4 py-5 text-left font-serif text-xl leading-[1.25] tracking-[-0.025em] text-[#f8f3ed] outline-none transition-colors hover:text-[#f0a3ae] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed] sm:text-2xl">
                  <span className="w-8 shrink-0 font-sans text-[0.68rem] font-semibold tracking-[0.12em] text-[#e1556b]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{faq.question}</span>
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-[#e1556b] transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-6 pl-12 pr-8 text-sm leading-7 text-white/72 sm:text-base sm:leading-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section
          aria-label="Closing statement"
          className="about-page__closing about-page__motion-section"
        >
          <p className="about-page__motion-item">FEGART</p>
          <blockquote className="about-page__motion-item">
            Art is where identity and emotion find their form.
          </blockquote>
          <Link className="about-page__motion-item" href="/works">
            Explore the collection
            <ArrowDown aria-hidden="true" />
          </Link>
        </section>
      </AboutPageMotion>
    </main>
  );
}
