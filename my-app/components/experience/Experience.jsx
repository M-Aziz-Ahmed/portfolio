import Link from "next/link";
import {
  FaSuitcase,
  FaCss3Alt,
  FaCode,
  FaChalkboardTeacher,
  FaExternalLinkAlt,
} from "react-icons/fa";

const experience = [
  {
    title: "Web Developer",
    company: "Oxibit Technologies",
    location: "DHA Phase 2, Lahore",
    duration: "1 year",
    description:
      "Built and maintained responsive web applications, collaborating with design and backend teams to ship production features.",
    icon: <FaSuitcase />,
    link: "https://www.linkedin.com/company/oxibit",
    linkLabel: "View company",
  },
  {
    title: "Web Designer",
    company: "House Of Professionals (HOP)",
    location: "Johar Town, Lahore",
    duration: "6 months",
    description:
      "Designed clean, mobile-first interfaces and translated design systems into pixel-perfect, responsive layouts.",
    icon: <FaCss3Alt />,
  },
  {
    title: "Freelance Web Developer",
    company: "Self-employed",
    location: "Remote",
    duration: "Ongoing",
    description:
      "Delivered live client projects end to end — from planning and UI design to development and deployment.",
    icon: <FaCode />,
    link: "https://www.medecose.com/",
    linkLabel: "View live project",
    current: true,
  },
  {
    title: "Online Instructor",
    company: "Discord Community",
    location: "Remote",
    duration: "100+ students",
    description:
      "Mentoring aspiring developers online, teaching web fundamentals and guiding them toward the right path in tech.",
    icon: <FaChalkboardTeacher />,
    link: "https://discord.gg/cAb8ej98NV",
    linkLabel: "Join community",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="section-pad border-t border-white/5"
    >
      <div className="section-shell">
        <span className="eyebrow">Journey</span>
        <h2 className="section-title mt-4">Experience</h2>
        <p className="section-subtitle">
          Roles and collaborations that shaped how I build products and work
          with teams.
        </p>

        <div className="relative mt-12 space-y-6 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-brand-500/60 before:via-white/10 before:to-transparent sm:before:left-[19px]">
          {experience.map((exp) => (
            <div key={exp.title} className="relative pl-12 sm:pl-16">
              <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-brand-400/40 bg-slate-900 text-sm text-brand-300 sm:h-10 sm:w-10 sm:text-base">
                {exp.icon}
              </span>

              <div className="glass-card p-5 transition hover:border-brand-400/30 hover:bg-white/[0.05] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white sm:text-lg">
                    {exp.title}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-1 text-sm text-brand-300">
                  {exp.company}
                  <span className="text-slate-500"> &middot; {exp.location}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {exp.description}
                </p>

                {exp.link && (
                  <Link
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition hover:text-brand-200"
                  >
                    {exp.linkLabel}
                    <FaExternalLinkAlt className="text-[10px]" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
