"use client";

import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const categories = [
  "All Works",
  "Pencil Drawing",
  "Portraits",
  "Painting",
  "Charcoal Drawing",
  "Watercolour",
] as const;

type Category = (typeof categories)[number];

type Artwork = {
  id: string;
  title: string;
  categories: Exclude<Category, "All Works">[];
  imageSrc?: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
};

const artworks: Artwork[] = [
  {
    id: "artwork-01",
    title: "Portrait in graphite",
    categories: ["Pencil Drawing", "Portraits"],
    imageSrc: "/Hb-Abubakar.png",
    alt: "Graphite portrait of a uniformed man wearing a cap and medals.",
    aspect: "portrait",
  },
  {
    id: "artwork-02",
    title: "Traffic in color",
    categories: ["Painting", "Watercolour"],
    imageSrc: "/buses.jpeg",
    alt: "Colorful painting of buses moving along a tree-lined road.",
    aspect: "square",
  },
  {
    id: "artwork-03",
    title: "A study in charcoal",
    categories: ["Pencil Drawing", "Portraits", "Charcoal Drawing"],
    imageSrc: "/Naija-President-Tinubu.png",
    alt: "Black-and-white portrait of a man wearing glasses, a cap, and patterned attire.",
    aspect: "portrait",
  },
  {
    id: "artwork-04",
    title: "Quiet river",
    categories: ["Painting"],
    imageSrc: "/river.jpeg",
    alt: "Colorful landscape painting of a river flowing between trees.",
    aspect: "landscape",
  },
  {
    id: "artwork-05",
    title: "Gathering in color",
    categories: ["Painting", "Portraits"],
    imageSrc: "/hero-image-02.jpg",
    alt: "Expressive painting of three figures wearing hats against a red and blue background.",
    aspect: "landscape",
  },
  {
    id: "artwork-06",
    title: "Lamplight",
    categories: ["Watercolour"],
    imageSrc: "/lantern.png",
    alt: "Bright painting of a lantern surrounded by berries and leaves on a yellow background.",
    aspect: "square",
  },
  {
    id: "artwork-07",
    title: "Above the crowd",
    categories: ["Portraits", "Painting"],
    imageSrc: "/steph-curry.png",
    alt: "Colorful painting of a basketball player leaping above a cheering crowd.",
    aspect: "landscape",
  },
  {
    id: "artwork-08",
    title: "Waterfall study",
    categories: ["Painting"],
    imageSrc: "/Vibrant-Palette-Knife-Waterfall-Landscape.png",
    alt: "Textured landscape painting of a stream cascading through a green forest.",
    aspect: "landscape",
  },
  {
    id: "artwork-09",
    title: "The open road",
    categories: ["Painting"],
    imageSrc: "/Vibrant-Highway.png",
    alt: "Vibrant painting of a highway crossing a green landscape.",
    aspect: "landscape",
  },
  {
    id: "artwork-10",
    title: "Portrait in red",
    categories: ["Pencil Drawing", "Portraits"],
    imageSrc: "/red-black.png",
    alt: "Monochrome portrait of a smiling woman accented with red.",
    aspect: "portrait",
  },
  {
    id: "artwork-11",
    title: "A bold stride",
    categories: ["Painting"],
    imageSrc: "/red-show.png",
    alt: "Painting of a woman in red heels against a bright blue background.",
    aspect: "portrait",
  },
  {
    id: "artwork-12",
    title: "The statesman",
    categories: ["Pencil Drawing", "Portraits"],
    imageSrc: "/tinubu.jpeg",
    alt: "Detailed pencil portrait of a statesman in traditional attire.",
    aspect: "portrait",
  },
  {
    id: "artwork-13",
    title: "The game",
    categories: ["Painting", "Portraits"],
    imageSrc: "/steph-curry.jpeg",
    alt: "Painting of a basketball player shooting before a crowd.",
    aspect: "landscape",
  },
  {
    id: "artwork-14",
    title: "Quiet confidence",
    categories: ["Pencil Drawing", "Portraits"],
    imageSrc: "/man-biro-art.png",
    alt: "Detailed biro portrait of a man with curly hair.",
    aspect: "portrait",
  },
  {
    id: "artwork-15",
    title: "Family bonds",
    categories: ["Pencil Drawing", "Portraits"],
    imageSrc: "/family-portrait.png",
    alt: "Monochrome portrait of a family of three.",
    aspect: "portrait",
  },
  {
    id: "artwork-16",
    title: "Crowned in blue",
    categories: ["Pencil Drawing", "Portraits"],
    imageSrc: "/biro-art.png",
    alt: "Detailed blue biro portrait of a woman with curly hair.",
    aspect: "portrait",
  },
  {
    id: "artwork-17",
    title: "Evening glow",
    categories: ["Painting", "Watercolour"],
    imageSrc: "/lamp.jpeg",
    alt: "Painting of a glowing lantern surrounded by leaves and berries.",
    aspect: "square",
  },
];

function getCategoryCount(category: Category) {
  if (category === "All Works") {
    return artworks.length;
  }

  return artworks.filter((work) =>
    work.categories.includes(category),
  ).length;
}

function ArtworkImage({ src, alt }: Readonly<{ src?: string; alt: string }>) {
  const [unavailable, setUnavailable] = useState(!src);

  if (!src || unavailable) {
    return (
      <div
        aria-label={alt}
        className="category-browser__image-fallback"
        role="img"
      >
        <span>{alt}</span>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className="category-browser__image"
      fill
      onError={() => setUnavailable(true)}
      sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 25vw"
      src={src}
    />
  );
}

export default function CategoryBrowser() {
  const [activeCategory, setActiveCategory] = useState<Category>("All Works");
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });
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

  const visibleWorks =
    activeCategory === "All Works"
      ? artworks
      : artworks.filter((work) =>
          work.categories.includes(activeCategory),
        );
  const gridColumns = Math.min(visibleWorks.length, 4);

  const selectCategory = (category: Category, index: number) => {
    setActiveCategory(category);
    emblaApi?.scrollTo(index);
  };

  return (
    <section
      className="category-browser"
      id="categories"
      aria-labelledby="category-browser-title"
    >
      <div className="category-browser__inner">
        <header className="category-browser__intro">
          <motion.p
            className="category-browser__eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
            viewport={{ amount: 0.6, once: true }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          >
            <span>FEGART</span>
            <span aria-hidden="true" />
            <span>Archive explorer</span>
          </motion.p>
          <h2 id="category-browser-title">
            Browse by <em>category</em>
          </h2>
          <motion.p
            className="category-browser__description"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            transition={{
              delay: reduceMotion ? 0 : 0.12,
              duration: reduceMotion ? 0 : 0.75,
              ease: "easeOut",
            }}
            viewport={{ amount: 0.6, once: true }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          >
            Explore the collection by medium and subject.
          </motion.p>
        </header>

        <div className="category-browser__toolbar">
          <div
            aria-label="Filter artworks by category"
            className="category-browser__viewport"
            ref={viewportRef}
            role="group"
          >
            <div className="category-browser__track">
              {categories.map((category, index) => {
                const count = getCategoryCount(category);

                return (
                  <div className="category-browser__slide" key={category}>
                    <button
                      aria-label={`${category}: ${count} items`}
                      aria-pressed={activeCategory === category}
                      className={
                        activeCategory === category
                          ? "category-browser__filter is-active"
                          : "category-browser__filter"
                      }
                      onClick={() => selectCategory(category, index)}
                      type="button"
                    >
                      <span>{category}</span>
                      <span
                        aria-hidden="true"
                        className="category-browser__filter-count"
                      >
                        {count.toString().padStart(2, "0")}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="category-browser__controls">
            <button
              aria-label="Scroll categories left"
              className="category-browser__arrow"
              disabled={!canScrollPrev}
              onClick={() => emblaApi?.scrollPrev()}
              type="button"
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              aria-label="Scroll categories right"
              className="category-browser__arrow"
              disabled={!canScrollNext}
              onClick={() => emblaApi?.scrollNext()}
              type="button"
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="category-browser__result-count" aria-live="polite">
          Showing {visibleWorks.length.toString().padStart(2, "0")} artworks
        </p>

        <ul
          className={`category-browser__grid category-browser__grid--columns-${gridColumns}`}
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visibleWorks.map((work, index) => (
              <motion.li
                animate={{ opacity: 1, y: 0 }}
                className={`category-browser__item category-browser__item--${work.aspect}`}
                exit={
                  reduceMotion
                    ? undefined
                    : { opacity: 0, y: -10, transition: { duration: 0.18 } }
                }
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                key={work.id}
                transition={{
                  duration: reduceMotion ? 0 : 0.55,
                  delay: reduceMotion ? 0 : index * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <figure className="category-browser__card">
                  <div
                    className={`category-browser__artwork category-browser__artwork--${work.aspect}`}
                  >
                    <ArtworkImage alt={work.alt} src={work.imageSrc} />
                  </div>
                  <figcaption className="category-browser__caption">
                    <span>{work.title}</span>
                    <span>{work.categories.join(" · ")}</span>
                  </figcaption>
                </figure>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
