'use client'
import { useEffect, useState } from "react";
import Image from "next/image";
import { FaTimes, FaAward, FaExpand } from "react-icons/fa";

const certificates = [
  {
    title: "Web Designing",
    duration: "2 Months",
    institute: "House Of Professionals (HOP), Johar Town, Lahore",
    imageSrc: "/certificate2.jpg",
  },
  {
    title: "Web Development",
    duration: "6 Months",
    institute: "House Of Professionals (HOP), Johar Town, Lahore",
    imageSrc: "/certificate1.png",
  },
  {
    title: "Data Science & Machine Learning",
    duration: "6 Months",
    institute: "Ideoversity, Arfa Kareem Tower, Lahore",
    imageSrc: "/certificate3.jpg",
  },
];

const Certificates = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section
        id="certifications"
        className="section-pad border-t border-white/5"
      >
        <div className="section-shell">
          <span className="eyebrow">Credentials</span>
          <h2 className="section-title mt-4">Certifications</h2>
          <p className="section-subtitle">
            Continuous learning, validated. Click any certificate to view it in
            full.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((cert) => (
              <button
                key={cert.title}
                type="button"
                onClick={() => setSelected(cert)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] text-left transition hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/[0.05]"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <Image
                    src={cert.imageSrc}
                    alt={`${cert.title} certificate`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-3 transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-xs text-slate-300 opacity-0 transition group-hover:opacity-100">
                    <FaExpand />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-brand-300">
                    <FaAward className="text-sm" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider">
                      {cert.duration}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{cert.institute}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <FaTimes />
            </button>

            <h3 className="pr-12 text-lg font-semibold text-white sm:text-xl">
              {selected.title}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {selected.institute} &middot; {selected.duration}
            </p>

            <div className="mt-5 overflow-hidden rounded-xl border border-white/10 bg-slate-950">
              <Image
                src={selected.imageSrc}
                alt={`${selected.title} certificate`}
                width={1000}
                height={700}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Certificates;
