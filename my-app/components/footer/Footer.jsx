import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaArrowUp } from "react-icons/fa";

const quickLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-slate-950 print:hidden">
      <div className="section-shell py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-white">
              Syed Muhammad Aziz Ahmed
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Full-stack developer crafting fast, accessible and delightful web
              experiences with React, Next.js and Django.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Link
                href="https://wa.me/message/VI3BD7PEX4PWF1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="icon-btn"
              >
                <FaWhatsapp />
              </Link>
              <Link
                href="https://www.instagram.com/azizahmed_2nd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="icon-btn"
              >
                <FaInstagram />
              </Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-brand-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-300">
              Get in touch
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Available for freelance and full-time opportunities.
            </p>
            <Link
              href="https://wa.me/message/VI3BD7PEX4PWF1"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition hover:text-brand-200"
            >
              Start a conversation
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Syed Muhammad Aziz Ahmed. All
            rights reserved.
          </p>
          <Link
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition hover:text-white"
          >
            Back to top
            <FaArrowUp className="text-[10px]" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
