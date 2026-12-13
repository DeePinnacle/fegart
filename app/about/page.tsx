import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Lightbulb,
  Palette,
  ScanEye,
} from "lucide-react";
import ArtistAbout from "@/components/artist-about";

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

export default function AboutPage() {
  return (
    <main className="about-page">
      <h1 className="sr-only">About the artist</h1>

      <header className="about-page__navigation">
        <Link
          aria-label="FEGART home"
          className="about-page__brand"
          href="/#home"
        >
          FEGART
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#home">Home</Link>
          <Link href="/#artwork">Works</Link>
          <Link aria-current="page" href="/about">
            About
          </Link>
          <Link href="/#commissions">Commissions</Link>
        </nav>
        <Link className="about-page__contact" href="/#commissions">
          Get in touch
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </header>

      <ArtistAbout />

      <section
        aria-labelledby="about-page-intro-title"
        className="about-page__intro"
        id="about-me"
      >
        <div className="about-page__intro-copy">
          <h2 id="about-page-intro-title">About Me</h2>
          <p>
            FEGART is the artistic identity of Oghenefegor Harmony Akporero.
            Her work brings precision and creative expression together to
            explore identity, culture and the human experience. Through drawing
            and painting, she gives visual form to emotions and ideas.
          </p>
          <Link className="about-page__text-link" href="/#artwork">
            Explore the works
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="about-page__artworks">
          {artworks.map((artwork, index) => (
            <figure className="about-page__artwork" key={artwork.src}>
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
        aria-labelledby="about-page-values-title"
        className="about-page__values"
        id="creative-values"
      >
        <div className="about-page__section-heading">
          <h2 id="about-page-values-title">Creative Values</h2>
        </div>

        <div className="about-page__value-grid">
          {values.map(({ description, icon: Icon, title }, index) => (
            <article className="about-page__value" key={title}>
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
        className="about-page__journey"
        id="creative-journey"
      >
        <figure className="about-page__journey-image">
          <Image
            alt="Painting of a sailboat against a coral-pink sea."
            className="about-page__journey-art"
            fill
            sizes="(max-width: 800px) 100vw, 48vw"
            src="/hero-image-01.jpg"
          />
          <figcaption>Art, identity and emotion</figcaption>
        </figure>

        <div className="about-page__journey-copy">
          <h2 id="about-page-journey-title">My Creative Journey</h2>
          <p>
            For around 5–10 years, Oghenefegor has continued to develop a
            practice rooted in drawing and painting. Her work brings precision
            and imagination together, exploring African culture, identity and
            emotion. Each new piece extends that exploration, turning ideas
            into visual stories.
          </p>
          <Link className="about-page__text-link" href="/#artwork">
            See selected works
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        aria-label="Closing statement"
        className="about-page__closing"
      >
        <p>FEGART</p>
        <blockquote>
          Art is where identity and emotion find their form.
        </blockquote>
        <Link href="/#artwork">
          Explore the collection
          <ArrowDown aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
