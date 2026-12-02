import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaPython,
  FaPhp,
  FaDatabase,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiDjango,
  SiFigma,
  SiTailwindcss,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

const skills = [
  {
    name: "HTML",
    icon: <FaHtml5 />,
    color: "text-orange-400",
    description: "Semantic, accessible markup with HTML5.",
    progress: 90,
  },
  {
    name: "CSS",
    icon: <FaCss3Alt />,
    color: "text-sky-400",
    description: "Modern layouts with Flexbox, Grid and animations.",
    progress: 90,
  },
  {
    name: "JavaScript",
    icon: <FaJs />,
    color: "text-yellow-400",
    description: "Dynamic, interactive client-side experiences.",
    progress: 75,
  },
  {
    name: "React",
    icon: <FaReact />,
    color: "text-cyan-400",
    description: "Component-driven interfaces and state management.",
    progress: 75,
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs />,
    color: "text-slate-100",
    description: "Fast, scalable full-stack web applications.",
    progress: 75,
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap />,
    color: "text-violet-400",
    description: "Responsive, mobile-first design systems.",
    progress: 90,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    color: "text-sky-300",
    description: "Utility-first styling for fast, consistent interfaces.",
    progress: 80,
  },
  {
    name: "Django",
    icon: <SiDjango />,
    color: "text-emerald-400",
    description: "Robust backend APIs with Python and Django.",
    progress: 70,
  },
  {
    name: "Figma",
    icon: <SiFigma />,
    color: "text-pink-400",
    description: "Clean UI design and prototyping.",
    progress: 60,
  },
  {
    name: "Python",
    icon: <FaPython />,
    color: "text-blue-400",
    description: "Scripting, data handling and backend logic.",
    progress: 70,
  },
  {
    name: "PHP",
    icon: <FaPhp />,
    color: "text-indigo-400",
    description: "Server-side scripting for dynamic web applications.",
    progress: 60,
  },
  {
    name: "SQL",
    icon: <FaDatabase />,
    color: "text-slate-300",
    description: "Relational database querying and data modelling.",
    progress: 65,
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
    color: "text-cyan-400",
    description: "Designing and managing relational databases.",
    progress: 65,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
    color: "text-emerald-400",
    description: "Document-based NoSQL data storage with MongoDB.",
    progress: 60,
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-pad border-t border-white/5">
      <div className="section-shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Toolkit</span>
            <h2 className="section-title mt-4">Skills &amp; Technologies</h2>
            <p className="section-subtitle">
              The tools and frameworks I reach for when building reliable,
              modern web products.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.05]"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-2xl ${skill.color}`}
                >
                  {skill.icon}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {skill.progress}% proficiency
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {skill.description}
              </p>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-amber-400 transition-all duration-700 group-hover:from-brand-400 group-hover:to-amber-300"
                  style={{ width: `${skill.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
