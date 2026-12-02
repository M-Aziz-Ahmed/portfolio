'use client'
import Link from "next/link";
import { FaPrint, FaArrowLeft } from "react-icons/fa";

const PrintButton = () => {
  return (
    <div className="mb-5 flex items-center justify-between gap-3 print:hidden">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-brand-400/60 hover:text-white"
      >
        <FaArrowLeft className="text-xs" />
        Back
      </Link>
      <button type="button" onClick={() => window.print()} className="btn-primary">
        <FaPrint />
        Print / Save as PDF
      </button>
    </div>
  );
};

export default PrintButton;
