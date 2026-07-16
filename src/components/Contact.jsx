import { data } from "../data/portafolio.js";
import cv from "../assets/MartínMaldonadoCV.pdf";

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-32 bg-stone-900">
      {/* Header */}
      <div className="flex items-center gap-4 mb-2">
        <div className="h-px w-12 bg-[#c96442]" />
        <p className="text-[#c96442] font-mono text-xs tracking-widest uppercase">
          Get in touch
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-12 items-end mt-6">
        {/* Columna izquierda: título + CTA */}
        <div>
          <h2 className="text-5xl md:text-6xl font-serif leading-tight mb-8">
            <span className="text-white">Let's build </span>
            <span className="text-[#c96442] italic">something that lasts.</span>
          </h2>

          <p className="text-stone-400 text-lg max-w-md mb-10">
            Currently building backend and full-stack systems — always open to
            hearing about new opportunities or interesting problems to solve.
          </p>

          <a
            href={`mailto:${data.email}`}
            className="inline-flex items-center gap-3 bg-[#c96442] text-white px-7 py-3 rounded-full font-bold text-sm hover:bg-[#d97a5f] transition-colors tracking-wide"
          >
            {data.email}
            <span>→</span>
          </a>
        </div>

        {/* Columna derecha: links secundarios */}
        <div className="flex flex-col gap-4 md:border-l md:border-stone-800 md:pl-8">
          <a
            href={data.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between text-stone-400 hover:text-white transition-colors"
          >
            <span className="font-mono text-xs tracking-widest uppercase">
              LinkedIn
            </span>
            <span className="text-stone-600 group-hover:text-[#c96442] transition-colors">
              ↗
            </span>
          </a>
          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between text-stone-400 hover:text-white transition-colors"
          >
            <span className="font-mono text-xs tracking-widest uppercase">
              GitHub
            </span>
            <span className="text-stone-600 group-hover:text-[#c96442] transition-colors">
              ↗
            </span>
          </a>
          <a
            href={cv}
            download
            className="group flex items-center justify-between text-stone-400 hover:text-white transition-colors"
          >
            <span className="font-mono text-xs tracking-widest uppercase">
              CV / PDF
            </span>
            <span className="text-stone-600 group-hover:text-[#c96442] transition-colors">
              ↓
            </span>
          </a>
        </div>
      </div>

      {/* Footer */}
      <p className="text-stone-700 font-mono text-xs mt-24 tracking-widest">
        © 2026 {data.name} · GUATEMALA
      </p>
    </section>
  );
}
