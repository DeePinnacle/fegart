import type { Metadata } from "next";
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import ContactMap from "@/components/contact-map";
import {
  contactDetails,
  contactMessages,
  createWhatsAppLink,
  phoneHref,
} from "@/config/contact";

export const metadata: Metadata = {
  title: "Contact | FEGART",
  description:
    "Get in touch with FEGART in Abuja, Nigeria, for art, commissions, exhibitions, collaborations, and media enquiries.",
};

const inquiryRoutes = [
  {
    number: "01",
    title: "General enquiries",
    description: "Questions about the work or the artist.",
    message: contactMessages.general,
  },
  {
    number: "02",
    title: "Commission availability",
    description: "Ask about future availability for a commission.",
    message: contactMessages.futureCommission,
  },
  {
    number: "03",
    title: "Exhibition invitations",
    description: "Share details about an exhibition opportunity.",
    message: contactMessages.exhibition,
  },
  {
    number: "04",
    title: "Creative collaborations",
    description: "Start a conversation about working together.",
    message: contactMessages.collaboration,
  },
  {
    number: "05",
    title: "Gallery representation",
    description: "Connect about gallery opportunities.",
    message: contactMessages.representation,
  },
  {
    number: "06",
    title: "Press and media",
    description: "Reach out for interviews or media enquiries.",
    message: contactMessages.press,
  },
];

const [latitude, longitude] = contactDetails.mapCoordinates;
const openMapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`;

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-[#100607] text-[#f8f3ed]">
      <section
        aria-labelledby="contact-title"
        className="relative isolate border-b border-white/15 bg-[radial-gradient(ellipse_at_78%_30%,rgba(184,15,45,0.2),transparent_35%),linear-gradient(120deg,#100607,#21090d_68%,#100607)]"
      >
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1560px] pb-16 pt-36 sm:w-[calc(100%-3rem)] sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
          <p className="flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/65 sm:text-[0.68rem]">
            <span>FEGART</span>
            <span aria-hidden="true" className="h-px w-9 bg-[#e1556b]" />
            <span>Contact</span>
          </p>

          <div className="mt-8 grid gap-9 lg:mt-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
            <h1
              className="max-w-[11ch] font-serif text-[clamp(4rem,12vw,10rem)] font-normal leading-[0.86] tracking-[-0.075em]"
              id="contact-title"
            >
              Let&apos;s start
              <br />
              <em className="text-[#e1556b]">a conversation.</em>
            </h1>

            <div className="max-w-xl pb-1 lg:justify-self-end">
              <p className="text-base leading-7 text-white/72 sm:text-lg sm:leading-8">
                For questions about the work, future commission availability,
                exhibitions, collaborations, or media, reach out directly.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 border border-[#b80f2d] bg-[#b80f2d] px-5 text-sm font-semibold text-white transition-colors hover:border-[#d35468] hover:bg-[#d35468] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed]"
                  href={createWhatsAppLink(contactMessages.general)}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <FaWhatsapp aria-hidden="true" className="size-4" />
                  Message on WhatsApp
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
                <a
                  className="inline-flex min-h-12 items-center justify-center gap-2.5 border border-white/35 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#100607] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed]"
                  href={phoneHref}
                >
                  <Phone aria-hidden="true" className="size-4" />
                  Call FEGART
                </a>
              </div>
            </div>
          </div>

          <a
            className="mt-12 inline-flex items-center gap-2 border-t border-white/20 pt-5 text-xs uppercase tracking-[0.14em] text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed] sm:mt-16"
            href="#location"
          >
            <MapPin aria-hidden="true" className="size-4 text-[#e1556b]" />
            Abuja, FCT, Nigeria
            <ArrowDown aria-hidden="true" className="ml-1 size-3.5 text-[#e1556b]" />
          </a>
        </div>
      </section>

      <section
        aria-labelledby="inquiry-title"
        className="relative border-b border-white/15"
        id="inquiries"
      >
        <div className="mx-auto w-[calc(100%-2rem)] max-w-[1560px] py-16 sm:w-[calc(100%-3rem)] sm:py-20 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#e1556b]">
                Direct enquiries
              </p>
              <h2
                className="mt-5 max-w-[10ch] font-serif text-[clamp(2.8rem,5vw,5.25rem)] leading-[0.93] tracking-[-0.065em]"
                id="inquiry-title"
              >
                What brings you <em className="text-[#e1556b]">here?</em>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/65 sm:text-base">
                Choose a topic to open a WhatsApp message with a helpful
                starting point. You can edit it before sending.
              </p>
              <a
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#f0a3ae] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed]"
                href={createWhatsAppLink(contactMessages.general)}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" className="size-4 text-[#e1556b]" />
                Or send a general message
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>

            <ul className="grid list-none grid-cols-1 gap-x-8 p-0 sm:grid-cols-2">
              {inquiryRoutes.map((route) => (
                <li className="border-t border-white/20" key={route.number}>
                  <a
                    className="group flex min-h-32 flex-col justify-between gap-5 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f8f3ed] sm:min-h-36"
                    href={createWhatsAppLink(route.message)}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="flex items-center justify-between text-[0.62rem] font-semibold tracking-[0.18em] text-[#e1556b]">
                      {route.number}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-white/55 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                      />
                    </span>
                    <span>
                      <span className="block font-serif text-xl tracking-[-0.025em] sm:text-2xl">
                        {route.title}
                      </span>
                      <span className="mt-1.5 block text-xs leading-5 text-white/55 sm:text-sm">
                        {route.description}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <span>FEGART · {contactDetails.phoneDisplay}</span>
            <a
              className="w-fit underline decoration-white/35 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed]"
              href={phoneHref}
            >
              Call the studio
            </a>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="location-title"
        className="bg-[radial-gradient(ellipse_at_12%_82%,rgba(184,15,45,0.16),transparent_38%),#16090a]"
        id="location"
      >
        <div className="mx-auto grid w-[calc(100%-2rem)] max-w-[1560px] gap-10 py-16 sm:w-[calc(100%-3rem)] sm:py-20 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-16 lg:py-28">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#e1556b]">
              Find FEGART
            </p>
            <h2
              className="mt-5 max-w-[9ch] font-serif text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-[-0.07em]"
              id="location-title"
            >
              Rooted in <em className="text-[#e1556b]">Abuja.</em>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/68 sm:text-base">
              FEGART is based in {contactDetails.location} and welcomes
              enquiries from across Nigeria and beyond.
            </p>
            <div className="mt-8 flex items-start gap-3 border-l border-[#e1556b] pl-4">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#e1556b]" />
              <p className="text-sm leading-6 text-white/68">
                The pin marks Kojo Motors, where Fegart studio is
                located.
              </p>
            </div>
            <a
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#f0a3ae] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8f3ed]"
              href={openMapUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              Open in OpenStreetMap
              <ArrowUpRight aria-hidden="true" className="size-4 text-[#e1556b]" />
            </a>
          </div>

          <div
            aria-label="Map of Kojo Motors, Mabushi, Abuja, Nigeria"
            className="overflow-hidden border border-white/20 bg-[#100607] shadow-[0_30px_90px_rgba(0,0,0,0.28)]"
            role="region"
          >
            <ContactMap />
          </div>
        </div>
      </section>
    </main>
  );
}
