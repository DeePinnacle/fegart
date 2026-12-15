import Image from "next/image";
import { ArrowDown } from "lucide-react";

type EditorialHeroProps = {
  actionHref: string;
  actionLabel: string;
  description: string;
  imageSrc: string;
  section: string;
  title: string;
};

export default function EditorialHero({
  actionHref,
  actionLabel,
  description,
  imageSrc,
  section,
  title,
}: EditorialHeroProps) {
  return (
    <header className="editorial-hero">
      <Image
        alt=""
        className="editorial-hero__art"
        fill
        priority
        sizes="100vw"
        src={imageSrc}
      />
      <div aria-hidden="true" className="editorial-hero__overlay" />
      <div className="editorial-hero__content">
        <div className="editorial-hero__copy">
          <p className="editorial-hero__eyebrow">
            <span>FEGART</span>
            <span aria-hidden="true" />
            <span>{section}</span>
          </p>
          <h1>{title}</h1>
          <p className="editorial-hero__description">{description}</p>
        </div>
        <a className="editorial-hero__link" href={actionHref}>
          {actionLabel}
          <ArrowDown aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
