import { data } from "../data/portafolio.js";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center max-w-5xl mx-auto px-6 pt-20">
      <div className="w-full">
        {/* Status */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <p className="font-mono text-xs text-zinc-500 tracking-widest uppercase">
            Available for opportunities · Guatemala / Remote
          </p>
        </div>

        {/* Nombre */}
        <h1 className="text-7xl md:text-8xl font-black leading-none tracking-tight mb-6">
          <span className="text-white">Martín</span>
          <br />
          <span className="text-zinc-700 italic font-black">Maldonado</span>
        </h1>

        {/* Role */}
        <div className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 bg-emerald-400" />
          <span className="font-mono text-emerald-400 text-sm tracking-widest uppercase">
            {data.role}
          </span>
        </div>

        {/* Bio */}
        <p className="text-zinc-400 text-lg max-w-xl leading-relaxed mb-12">
          Building web apps from database to UI. Passionate about clean code,
          real-world problem solving, and continuously growing as an engineer.
        </p>

        {/* Stats */}
        <div className="flex gap-10 mb-12 border-y border-zinc-800 py-6">
          <div>
            <p className="text-2xl font-bold text-white">2+</p>
            <p className="text-zinc-500 text-xs font-mono uppercase tracking-wider mt-1">
              Years exp.
            </p>
          </div>
          <div className="w-px bg-zinc-800" />
          <div>
            <p className="text-2xl font-bold text-white">10+</p>
            <p className="text-zinc-500 text-xs font-mono uppercase tracking-wider mt-1">
              Technologies
            </p>
          </div>
          <div className="w-px bg-zinc-800" />
          <div>
            <p className="text-2xl font-bold text-white">6to</p>
            <p className="text-zinc-500 text-xs font-mono uppercase tracking-wider mt-1">
              Semester · CS
            </p>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4">
          <a
            href="#contact"
            className="bg-emerald-500 text-black px-7 py-3 font-bold text-sm hover:bg-emerald-400 transition-colors tracking-wide"
          >
            Get in touch
          </a>

          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-zinc-700 px-7 py-3 text-sm text-zinc-300 hover:border-zinc-400 hover:text-white transition-colors tracking-wide"
          >
            GitHub
          </a>

          <a
            href="#experience"
            className="px-7 py-3 text-sm text-zinc-500 hover:text-zinc-300 transition-colors tracking-wide"
          >
            View work
          </a>
        </div>
      </div>
    </section>
  );
}
