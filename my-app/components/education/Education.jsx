import { FaGraduationCap, FaCalendarAlt } from "react-icons/fa";

const educationList = [
  {
    title: "Bachelor of Business & Information Technology (BBIT)",
    duration: "First Semester",
    institute: "Virtual University (VU), Lahore",
    current: true,
  },
  {
    title: "Intermediate of Computer Science (ICS)",
    duration: "2022 - 2024",
    institute: "Government College of Science (GCS), Wahdat Road, Lahore",
  },
  {
    title: "Matriculation in Science (Biology)",
    duration: "2020 - 2022",
    institute: "Divisional Public School (DPS), Model Town, Lahore",
  },
];

const Education = () => {
  return (
    <section id="education" className="section-pad border-t border-white/5">
      <div className="section-shell">
        <span className="eyebrow">Academic background</span>
        <h2 className="section-title mt-4">Education</h2>
        <p className="section-subtitle">
          A foundation in computer science combined with business and
          information technology.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {educationList.map((edu) => (
            <div
              key={edu.title}
              className="glass-card flex flex-col p-6 transition hover:-translate-y-1 hover:border-brand-400/30 hover:bg-white/[0.05]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/15 text-lg text-brand-300">
                  <FaGraduationCap />
                </span>
                {edu.current && (
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    In progress
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-white">
                {edu.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                {edu.institute}
              </p>

              <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-300">
                <FaCalendarAlt className="text-brand-300" />
                {edu.duration}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
