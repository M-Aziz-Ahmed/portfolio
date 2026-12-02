import Link from "next/link";
import PrintButton from "@/components/cv/PrintButton";
import {
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
  FaDiscord,
  FaExternalLinkAlt,
} from "react-icons/fa";

export const metadata = {
  title: "CV — Syed Muhammad Aziz Ahmed",
  description:
    "Printable CV of Syed Muhammad Aziz Ahmed — full-stack web developer.",
};

const skillGroups = [
  {
    label: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  { label: "Backend", items: ["Python", "Django", "PHP"] },
  { label: "Databases", items: ["SQL", "MySQL", "MongoDB"] },
  { label: "Design", items: ["Figma", "Responsive UI/UX"] },
];

const experience = [
  {
    title: "Web Developer",
    company: "Oxibit Technologies",
    location: "Lahore, Pakistan",
    duration: "1 year",
    description:
      "Built and maintained responsive web applications, collaborating with design and backend teams to ship production features.",
  },
  {
    title: "Web Designer",
    company: "House Of Professionals (HOP)",
    location: "Lahore, Pakistan",
    duration: "6 months",
    description:
      "Designed clean, mobile-first interfaces and translated design systems into pixel-perfect responsive layouts.",
  },
  {
    title: "Freelance Web Developer",
    company: "Self-employed",
    location: "Remote",
    duration: "Ongoing",
    description:
      "Delivered live client projects end to end — planning, UI design, development and deployment.",
  },
  {
    title: "Online Instructor",
    company: "Discord Community",
    location: "Remote",
    duration: "100+ students",
    description:
      "Mentored aspiring developers online, teaching web fundamentals and guiding them into the right path in tech.",
  },
];

const projects = [
  {
    title: "Scent Inn",
    url: "https://scent-inn.vercel.app/",
    description: "Luxury perfume and fragrance e-commerce storefront.",
  },
  {
    title: "Gullkar",
    url: "https://gullkar.com/",
    description: "Crafted clothing e-commerce website for a fashion brand.",
  },
  {
    title: "AnonTweet",
    url: "https://anontweet.vercel.app/",
    description: "Anonymous social platform with chats, voice rooms and mini-apps.",
  },
  {
    title: "Medecose",
    url: "https://www.medecose.com/",
    description: "Healthcare and medical supplies e-commerce site (freelance).",
  },
  {
    title: "Mouse DPI Checker",
    url: "https://mousedpi.vercel.app/",
    description: "Browser tool that measures mouse DPI accurately.",
  },
  {
    title: "Track The Ball",
    url: "https://tracktheball.vercel.app/",
    description: "Interactive browser game built with JavaScript.",
  },
];

const education = [
  {
    title: "Bachelor of Business & Information Technology (BBIT)",
    institute: "Virtual University (VU), Lahore",
    duration: "In progress — First Semester",
  },
  {
    title: "Intermediate of Computer Science (ICS)",
    institute: "Government College of Science (GCS), Lahore",
    duration: "2022 - 2024",
  },
  {
    title: "Matriculation in Science (Biology)",
    institute: "Divisional Public School (DPS), Lahore",
    duration: "2020 - 2022",
  },
];

const certifications = [
  { title: "Web Development", institute: "House Of Professionals (HOP)", duration: "6 Months" },
  { title: "Web Designing", institute: "House Of Professionals (HOP)", duration: "2 Months" },
  {
    title: "Data Science & Machine Learning",
    institute: "Ideoversity, Arfa Kareem Tower, Lahore",
    duration: "6 Months",
  },
];

const sectionTitle =
  "border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 print:border-slate-300";

const CVPage = () => {
  return (
    <div className="cv-root bg-slate-950 py-10 print:bg-white print:py-0">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 print:max-w-none print:px-0">
        <PrintButton />

        <article className="cv-sheet overflow-hidden rounded-3xl bg-white text-slate-800 shadow-2xl print:rounded-none print:shadow-none">
          <header className="border-b border-slate-700 bg-slate-900 px-6 py-8 text-white sm:px-10 sm:py-10 print:border-slate-300 print:bg-white print:text-slate-900">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Syed Muhammad Aziz Ahmed
                </h1>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300 print:text-slate-600">
                  Full-Stack Web Developer
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 print:text-slate-700">
                  Full-stack developer with 6+ years of experience building
                  dynamic, user-friendly web applications with React, Next.js
                  and Django. Focused on clean, efficient code and responsive,
                  mobile-first design — and passionate about mentoring new
                  developers.
                </p>
              </div>

              <div className="space-y-2 text-sm text-slate-300 print:text-slate-700">
                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-brand-300 print:text-slate-500" />
                  Lahore, Pakistan
                </p>
                <Link
                  href="https://wa.me/message/VI3BD7PEX4PWF1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition hover:text-white"
                >
                  <FaWhatsapp className="text-brand-300 print:text-slate-500" />
                  WhatsApp
                </Link>
                <Link
                  href="https://www.instagram.com/azizahmed_2nd/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition hover:text-white"
                >
                  <FaInstagram className="text-brand-300 print:text-slate-500" />
                  instagram.com/azizahmed_2nd
                </Link>
                <Link
                  href="https://discord.gg/cAb8ej98NV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition hover:text-white"
                >
                  <FaDiscord className="text-brand-300 print:text-slate-500" />
                  Discord Community
                </Link>
              </div>
            </div>
          </header>

          <div className="space-y-8 px-6 py-8 sm:px-10 sm:py-10">
            <section>
              <h2 className={sectionTitle}>Skills</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-lg border border-slate-200 p-4 print:border-slate-300"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                      {group.label}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {group.items.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className={sectionTitle}>Experience</h2>
              <div className="mt-4 space-y-4">
                {experience.map((exp) => (
                  <div
                    key={exp.title}
                    className="break-inside-avoid border-l-2 border-brand-500 pl-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {exp.title}
                      </h3>
                      <span className="text-xs font-medium text-slate-500">
                        {exp.duration}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-brand-600">
                      {exp.company}{" "}
                      <span className="text-slate-400">· {exp.location}</span>
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className={sectionTitle}>Selected Projects</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {projects.map((project) => (
                  <Link
                    key={project.title}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-inside-avoid rounded-lg border border-slate-200 p-4 transition hover:border-brand-400 print:border-slate-300"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {project.title}
                      </h3>
                      <FaExternalLinkAlt className="text-[10px] text-slate-400 print:hidden" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                    <p className="mt-1.5 text-[11px] font-medium text-brand-600">
                      {project.url
                        .replace(/^https?:\/\//, "")
                        .replace(/\/$/, "")}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            <div className="grid gap-8 sm:grid-cols-2">
              <section>
                <h2 className={sectionTitle}>Education</h2>
                <div className="mt-4 space-y-4">
                  {education.map((edu) => (
                    <div key={edu.title} className="break-inside-avoid">
                      <h3 className="text-sm font-semibold leading-snug text-slate-900">
                        {edu.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {edu.institute}
                      </p>
                      <p className="text-xs font-medium text-brand-600">
                        {edu.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className={sectionTitle}>Certifications</h2>
                <div className="mt-4 space-y-4">
                  {certifications.map((cert) => (
                    <div key={cert.title} className="break-inside-avoid">
                      <h3 className="text-sm font-semibold leading-snug text-slate-900">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {cert.institute}
                      </p>
                      <p className="text-xs font-medium text-brand-600">
                        {cert.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </article>

        <p className="mt-6 text-center text-xs text-slate-500 print:hidden">
          Tip: use the print dialog to save this CV as a PDF.
        </p>
      </div>
    </div>
  );
};

export default CVPage;
