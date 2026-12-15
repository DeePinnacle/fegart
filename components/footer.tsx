import Link from "next/link";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import {
  contactDetails,
  contactMessages,
  createWhatsAppLink,
  phoneHref,
} from "@/config/contact";

const navigation = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Works", href: "/works" },
  { label: "Commissions", href: "/#commissions" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Commission Policy", href: "/commission-policy" },
  {
    label: "Copyright & Artwork Usage",
    href: "/copyright-and-artwork-usage",
  },
  {
    label: "Cancellation & Refund",
    href: "/cancellation-and-refund-policy",
  },
];

const copyrightYear = 2026;

export default function Footer() {
  return (
    <footer
      className="site-footer border-t border-white/15 text-[#f8f3ed]"
      style={{
        background:
          "radial-gradient(ellipse at 86% 28%, rgba(184, 15, 45, 0.18), transparent 34%), #100607",
      }}
    >
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1560px] py-16 sm:w-[calc(100%-3rem)] sm:py-20 lg:py-24">
        <div className="grid gap-14 border-b border-white/15 pb-14 lg:grid-cols-[1fr_0.7fr_0.7fr] lg:gap-16 lg:pb-16">
          <div>
            <Link
              className="inline-block text-[clamp(3.25rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.07em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a3ae]"
              href="#home"
            >
              FEGART
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/65 sm:text-base">
              Contemporary art shaped by identity, emotion, and original
              expression.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                aria-label="Visit FEGART on Instagram"
                className="inline-flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#e1556b] hover:bg-[#b80f2d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a3ae]"
                href="https://www.instagram.com/feg_art/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <FaInstagram aria-hidden="true" className="size-5" />
              </a>
              <a
                aria-label="Contact FEGART on WhatsApp"
                className="inline-flex size-11 items-center justify-center border border-white/25 text-white transition-colors hover:border-[#e1556b] hover:bg-[#b80f2d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a3ae]"
                href={createWhatsAppLink(contactMessages.general)}
                rel="noopener noreferrer"
                target="_blank"
              >
                <FaWhatsapp aria-hidden="true" className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#e1556b]">
              Explore
            </h2>
            <nav aria-label="Footer navigation" className="mt-6">
              <ul className="grid gap-4">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="text-sm text-white/72 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a3ae]"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#e1556b]">
              Contact
            </h2>
            <address className="mt-6 not-italic">
              <p className="text-sm leading-7 text-white/72">
                Synchub Creative Center
                <br />
                First Floor, Kojo Motors, Mabushi
                <br />
                Abuja, Nigeria
              </p>
              <a
                className="mt-4 inline-block text-sm text-white/72 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a3ae]"
                href={phoneHref}
              >
                {contactDetails.phoneDisplay}
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-8 pt-8 lg:flex-row lg:items-start lg:justify-between">
          <p className="text-xs leading-6 text-white/50">
            © {copyrightYear} FEGART. All rights reserved.
          </p>
          <nav aria-label="Legal links">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    className="text-xs text-white/55 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f0a3ae]"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
