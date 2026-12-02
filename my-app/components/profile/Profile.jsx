import Link from "next/link";
import Image from "next/image";
import {
  FaReact,
  FaCode,
  FaChalkboardTeacher,
  FaArrowRight,
  FaWhatsapp,
  FaInstagram,
  FaPrint,
} from "react-icons/fa";
import { SiNextdotjs, SiDjango } from "react-icons/si";

const stats = [
  { value: "6+", label: "Years coding" },
  { value: "10+", label: "Projects shipped" },
  { value: "100+", label: "Students mentored" },
  { value: "3", label: "Certifications" },
];

const highlights = [
  {
    icon: <FaCode />,
    title: "Full-Stack Development",
    description:
      "Dynamic, user-friendly applications built end to end with React, Next.js and Django.",
  },
  {
    icon: <FaReact />,
    title: "Clean & Scalable Code",
    description:
      "Efficient, maintainable code and high-quality solutions aligned with business goals.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Mentoring Developers",
    description:
      "Guiding young developers online and sharing best practices across the community.",
  },
];

const techBadges = [
  { icon: <FaReact />, label: "React", position: "left-0 top-10", color: "text-cyan-300" },
  { icon: <SiNextdotjs />, label: "Next.js", position: "right-0 top-24", color: "text-white" },
  { icon: <SiDjango />, label: "Django", position: "bottom-10 left-4", color: "text-emerald-300" },
];

const Profile = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

      <div className="section-shell relative py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-up">
            <span className="eyebrow">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for opportunities
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="gradient-text">Syed Muhammad Aziz Ahmed</span>
            </h1>

            <p className="mt-4 font-mono text-sm uppercase tracking-[0.2em] text-brand-300">
              Full-Stack Developer &amp; Online Instructor
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I&apos;ve been honing my craft in web development since 2018,
              building dynamic, user-friendly applications with React, Next.js
              and Django. I love turning ideas into clean, efficient code that
              delivers real business value.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="#projects" className="btn-primary">
                View my work
                <FaArrowRight className="text-xs" />
              </Link>
              <Link
                href="https://wa.me/message/VI3BD7PEX4PWF1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                <FaWhatsapp className="text-base" />
                Let&apos;s talk
              </Link>
              <Link href="/cv" className="btn-ghost">
                <FaPrint className="text-base" />
                Print CV
              </Link>
              <Link
                href="https://www.instagram.com/azizahmed_2nd/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="icon-btn h-12 w-12"
              >
                <FaInstagram />
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
                >
                  <dt className="text-2xl font-bold text-white">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs text-slate-400">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-sm animate-fade-in">
            <div className="absolute inset-6 animate-pulse-glow rounded-full bg-gradient-to-tr from-brand-500/40 via-amber-400/20 to-indigo-500/30 blur-2xl" />

            <div className="relative mx-auto aspect-square w-full max-w-xs rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-3 shadow-2xl shadow-black/40 backdrop-blur">
              <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/logo.jpg"
                  alt="Syed Muhammad Aziz Ahmed"
                  fill
                  sizes="(max-width: 768px) 320px, 384px"
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
              </div>
            </div>

            {techBadges.map((badge) => (
              <div
                key={badge.label}
                className={`absolute flex animate-float items-center gap-2 rounded-full border border-white/10 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-white shadow-lg shadow-black/30 backdrop-blur ${badge.position}`}
              >
                <span className={`text-base ${badge.color}`}>{badge.icon}</span>
                {badge.label}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.05]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-lg text-brand-300 transition group-hover:bg-brand-500/25">
                {item.icon}
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Profile;
