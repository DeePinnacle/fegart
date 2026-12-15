import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Copyright } from "lucide-react";
import { copyrightAndArtworkUsage } from "@/config/policies";

export const metadata: Metadata = {
  title: "Copyright & Artwork Usage | FEGART",
  description:
    "Learn how FEGART artwork, images, commissioned work, and creative materials may be used.",
};

export default function CopyrightAndArtworkUsagePage() {
  return (
    <main className="min-h-screen bg-[#f8f3ed] text-[#161113]">
      <section className="border-b border-[#161113]/15 bg-[#100607] text-[#f8f3ed]">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1560px] pb-16 pt-36 sm:w-[calc(100%-3rem)] sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
          <p className="flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/65 sm:text-[0.68rem]">
            <span>FEGART</span>
            <span aria-hidden="true" className="h-px w-9 bg-[#e1556b]" />
            <span>Legal</span>
          </p>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
            <h1 className="max-w-[13ch] font-serif text-[clamp(3.5rem,8.5vw,7.5rem)] font-normal leading-[0.88] tracking-[-0.075em]">
              Copyright &amp;
              <br />
              <em className="text-[#e1556b]">Artwork Usage.</em>
            </h1>

            <div className="max-w-xl lg:justify-self-end">
              <div className="flex items-start gap-3 border-l border-[#e1556b] pl-4">
                <Copyright
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-[#e1556b]"
                />
                <p className="text-sm leading-6 text-white/72 sm:text-base">
                  {copyrightAndArtworkUsage.status}
                </p>
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.14em] text-white/45">
                Effective: {copyrightAndArtworkUsage.effectiveDate}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1560px] gap-12 py-16 sm:w-[calc(100%-3rem)] sm:py-20 lg:grid-cols-[0.32fr_0.68fr] lg:gap-24 lg:py-28">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#b80f2d]">
            On this page
          </p>
          <nav aria-label="Copyright and artwork usage sections" className="mt-6">
            <ol className="border-t border-[#161113]/18">
              {copyrightAndArtworkUsage.sections.map((section, index) => (
                <li className="border-b border-[#161113]/18" key={section.id}>
                  <a
                    className="flex items-center gap-4 py-3 text-sm text-[#161113]/68 transition-colors hover:text-[#b80f2d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b80f2d]"
                    href={`#${section.id}`}
                  >
                    <span className="font-mono text-[0.65rem] text-[#b80f2d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <article>
          <div className="border-b border-[#161113]/18 pb-8">
            <p className="max-w-2xl text-base leading-8 text-[#161113]/72 sm:text-lg">
              This policy explains the rights that apply to FEGART artwork,
              images, and creative materials displayed or created by the
              artist.
            </p>
          </div>

          <div className="divide-y divide-[#161113]/18">
            {copyrightAndArtworkUsage.sections.map((section, index) => (
              <section
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-28 py-10 sm:py-12"
                id={section.id}
                key={section.id}
              >
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#b80f2d]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2
                  className="mt-3 font-serif text-3xl leading-tight tracking-[-0.035em] sm:text-4xl"
                  id={`${section.id}-title`}
                >
                  {section.title}
                </h2>
                <div className="mt-6 max-w-3xl space-y-5">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      className="text-sm leading-7 text-[#161113]/72 sm:text-base sm:leading-8"
                      key={paragraph}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="flex flex-col gap-5 border-t border-[#161113]/18 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-[#161113]/62">
              Need permission to use an artwork or image? Send the intended use
              details to FEGART.
            </p>
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#b80f2d] transition-colors hover:text-[#80101f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b80f2d]"
              href="/contact"
            >
              Request permission
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
