import { data } from '../data/portafolio.js'

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-24">

      {/* Header */}
      <div className="flex items-center gap-4 mb-2">
        <div className="h-px w-12 bg-emerald-400" />
        <p className="text-emerald-400 font-mono text-xs tracking-widest uppercase">Track record</p>
      </div>
      <h2 className="text-3xl font-bold mb-12">Experience</h2>

      {/* Jobs */}
      <div className="space-y-12">
        {data.experience.map((job, i) => (
          <div key={i} className="grid grid-cols-[1fr_2fr] gap-8">

            {/* Columna izquierda: período */}
            <div className="pt-1">
              <p className="text-zinc-500 font-mono text-xs tracking-wider">{job.period}</p>
            </div>

            {/* Columna derecha: contenido */}
            <div className="border-l-2 border-zinc-800 pl-6">
              <h3 className="text-lg font-semibold text-white mb-1">{job.title}</h3>
              <p className="text-emerald-400 text-sm font-mono mb-4">{job.company}</p>
              <ul className="space-y-2">
                {job.bullets.map((b, j) => (
                  <li key={j} className="text-zinc-400 text-sm flex gap-3">
                    <span className="text-zinc-600 mt-0.5">—</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ))}
      </div>

    </section>
  )
}