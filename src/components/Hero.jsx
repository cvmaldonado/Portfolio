import { data } from "../data/portafolio.js";
import cv from "../assets/MartínMaldonadoCV.pdf";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center max-w-5xl mx-auto px-6 pt-20 bg-stone-900">
      <div className="w-full">
        {/* Status */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#c96442] animate-pulse" />
          <p className="font-mono text-xs text-stone-500 tracking-widest uppercase">
            Available for opportunities · Guatemala / Remote
          </p>
        </div>

        {/* Nombre */}
        <h1 className="text-7xl md:text-8xl font-black leading-none tracking-tight mb-6">
          <span className="text-white">Martín</span>
          <br />
          <span className="text-stone-700 italic font-black">Maldonado</span>
        </h1>

        {/* Role */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 bg-[#c96442]" />
          <span className="font-mono text-[#c96442] text-sm tracking-widest uppercase">
            {data.role}
          </span>
        </div>

        {/* Bio */}
        <p className="text-stone-400 text-lg max-w-xl leading-relaxed mb-12">
          I build the layer between the database and the interface — REST APIs
          in Node.js, SQL that carries real business logic, and the React /
          Angular screens that consume them. Not tutorial projects: systems that
          run in production and keep running.
        </p>

        {/* Stats */}
        <div className="flex gap-10 mb-12 border-y border-stone-800 py-6">
          <div>
            <p className="text-2xl font-bold text-white">2+</p>
            <p className="text-stone-500 text-xs font-mono uppercase tracking-wider mt-1">
              Years exp.
            </p>
          </div>
          <div className="w-px bg-stone-800" />
          <div>
            <p className="text-2xl font-bold text-white">10+</p>
            <p className="text-stone-500 text-xs font-mono uppercase tracking-wider mt-1">
              Technologies
            </p>
          </div>
          <div className="w-px bg-stone-800" />
          <div>
            <p className="text-2xl font-bold text-white">6to</p>
            <p className="text-stone-500 text-xs font-mono uppercase tracking-wider mt-1">
              Semester · CS
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="bg-[#c96442] text-white px-7 py-3 font-bold text-sm hover:bg-[#d97a5f] transition-colors tracking-wide"
          >
            Get in touch
          </a>

          <a
            href={cv}
            download
            className="border border-stone-700 px-7 py-3 text-sm text-stone-300 hover:border-[#c96442] hover:text-[#c96442] transition-colors tracking-wide"
          >
            Download CV
          </a>

          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-stone-700 px-7 py-3 text-sm text-stone-300 hover:border-stone-400 hover:text-white transition-colors tracking-wide"
          >
            GitHub
          </a>

          <a
            href="#experience"
            className="px-7 py-3 text-sm text-stone-500 hover:text-stone-300 transition-colors tracking-wide"
          >
            View work
          </a>
        </div>
      </div>
    </section>
  );
}
