import Link from "next/link";
import {
  FaExternalLinkAlt,
  FaTshirt,
  FaUserSecret,
  FaMousePointer,
  FaBaseballBall,
  FaStethoscope,
} from "react-icons/fa";
import { GiPerfumeBottle } from "react-icons/gi";

const projects = [
  {
    title: "Scent Inn",
    url: "https://scent-inn.vercel.app/",
    description:
      "A luxury perfume and fragrance storefront with a curated catalog, cart and cash-on-delivery checkout.",
    tags: ["Next.js", "E-Commerce", "UI/UX"],
    icon: <GiPerfumeBottle />,
    gradient: "from-rose-500/30 via-amber-500/15 to-slate-900",
  },
  {
    title: "Gullkar",
    url: "https://gullkar.com/",
    description:
      "A crafted clothing e-commerce website for a fashion brand, featuring collections, cart and a polished storefront.",
    tags: ["E-Commerce", "Next.js", "Responsive"],
    icon: <FaTshirt />,
    gradient: "from-fuchsia-500/30 via-purple-500/15 to-slate-900",
  },
  {
    title: "AnonTweet",
    url: "https://anontweet.vercel.app/",
    description:
      "An anonymous social platform with chats, voice rooms, communities, reels and a suite of built-in mini-apps.",
    tags: ["Social", "Realtime", "Next.js"],
    icon: <FaUserSecret />,
    gradient: "from-sky-500/30 via-indigo-500/15 to-slate-900",
  },
  {
    title: "Mouse DPI Checker",
    url: "https://mousedpi.vercel.app/",
    description:
      "A lightweight browser tool that measures mouse DPI accurately from raw pointer movement.",
    tags: ["Tool", "Next.js", "JavaScript"],
    icon: <FaMousePointer />,
    gradient: "from-emerald-500/30 via-teal-500/15 to-slate-900",
  },
  {
    title: "Track The Ball",
    url: "https://tracktheball.vercel.app/",
    description:
      "An interactive browser game that challenges players to keep their eyes on a fast-moving ball.",
    tags: ["Game", "JavaScript", "Canvas"],
    icon: <FaBaseballBall />,
    gradient: "from-amber-500/30 via-orange-500/15 to-slate-900",
  },
  {
    title: "Medecose",
    url: "https://www.medecose.com/",
    description:
      "A live freelance project — a modern healthcare and medical supplies e-commerce website.",
    tags: ["Freelance", "E-Commerce", "Live"],
    icon: <FaStethoscope />,
    gradient: "from-cyan-500/30 via-blue-500/15 to-slate-900",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-pad border-t border-white/5">
      <div className="section-shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 className="section-title mt-4">Projects</h2>
            <p className="section-subtitle">
              A selection of live products and experiments I&apos;ve designed
              and built — from e-commerce storefronts to social platforms.
            </p>
          </div>
          <Link
            href="https://wa.me/message/VI3BD7PEX4PWF1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost shrink-0"
          >
            Start a project
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition hover:-translate-y-1.5 hover:border-brand-400/40 hover:shadow-2xl hover:shadow-brand-500/10"
            >
              <div
                className={`relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
              >
                <div className="absolute inset-0 bg-grid opacity-40" />
                <span className="relative text-6xl text-white/90 drop-shadow-lg transition duration-500 group-hover:scale-110">
                  {project.icon}
                </span>
                <span className="absolute right-3 top-3 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  Live
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <FaExternalLinkAlt className="shrink-0 text-xs text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-300" />
                </div>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
