import { data } from '../data/portafolio.js'

export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-24 bg-stone-900">

      {/* Header */}
      <div className="flex items-center gap-4 mb-2">
        <div className="h-px w-12 bg-[#c96442]" />
        <p className="text-[#c96442] font-mono text-xs tracking-widest uppercase">
          Get in touch
        </p>
      </div>

      {/* Título grande */}
      <h2 className="text-5xl font-black mb-6 text-white">
        Let's build <span className="text-stone-700 italic">something.</span>
      </h2>

      <p className="text-stone-400 text-lg max-w-lg mb-12">
        Open to job opportunities, freelance projects, or just a good tech conversation.
        Feel free to reach out.
      </p>

      {/* Links */}
      <div className="flex flex-col gap-4">

        <a href={`mailto:${data.email}`}
          className="group flex items-center justify-between max-w-md border border-stone-800 px-6 py-4 hover:border-[#c96442] transition-colors">
          <div>
            <p className="text-xs font-mono text-stone-500 uppercase tracking-widest mb-1">
              Email
            </p>
            <p className="text-white text-sm">
              {data.email} on Email
            </p>
          </div>
          <span className="text-stone-600 group-hover:text-[#c96442] transition-colors text-lg">
            →
          </span>
        </a>

        <a href={data.github} target="_blank" rel="noopener noreferrer"
          className="group flex items-center justify-between max-w-md border border-stone-800 px-6 py-4 hover:border-[#c96442] transition-colors">
          <div>
            <p className="text-xs font-mono text-stone-500 uppercase tracking-widest mb-1">
              GitHub
            </p>
            <p className="text-white text-sm">
              {data.githubName} on GitHub
            </p>
          </div>
          <span className="text-stone-600 group-hover:text-[#c96442] transition-colors text-lg">
            →
          </span>
        </a>

        <a href={data.linkedin} target="_blank" rel="noopener noreferrer"
          className="group flex items-center justify-between max-w-md border border-stone-800 px-6 py-4 hover:border-[#c96442] transition-colors">
          <div>
            <p className="text-xs font-mono text-stone-500 uppercase tracking-widest mb-1">
              LinkedIn
            </p>
            <p className="text-white text-sm">
              {data.linkedinName} in LinkedIn
            </p>
          </div>
          <span className="text-stone-600 group-hover:text-[#c96442] transition-colors text-lg">
            →
          </span>
        </a>
      </div>

      {/* Footer */}
      <p className="text-stone-700 font-mono text-xs mt-24 tracking-widest">
        © 2026 Martín Maldonado · GUATEMALA
      </p>

    </section>
  )
}