'use client'
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaBars, FaTimes, FaWhatsapp, FaInstagram } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
];

const socials = [
  {
    label: "WhatsApp",
    href: "https://wa.me/message/VI3BD7PEX4PWF1",
    icon: <FaWhatsapp />,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/azizahmed_2nd/",
    icon: <FaInstagram />,
  },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl print:hidden">
      <nav className="section-shell flex h-16 items-center justify-between">
        <Link
          href="#home"
          className="group flex items-center gap-3"
          onClick={() => setIsOpen(false)}
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-brand-500/40 transition group-hover:ring-brand-400">
            <Image
              src="/logo.jpg"
              alt="Syed Muhammad Aziz Ahmed"
              fill
              sizes="40px"
              className="object-cover"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-white">
              Aziz Ahmed
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
              Full-Stack Dev
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-white/10" />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1.5 sm:flex">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="icon-btn h-9 w-9 text-base"
              >
                {social.icon}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            className="icon-btn h-10 w-10 text-lg lg:hidden"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-t border-white/10 bg-slate-950/95 transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="section-shell flex flex-col gap-1 py-4">
          {navLinks.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-4">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost flex-1 px-4 py-2.5 text-xs"
              >
                {social.icon}
                {social.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
