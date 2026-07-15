import { data } from "../data/portafolio.js";

export default function Work() {
  return (
    <section id="work" className="max-w-5xl mx-auto px-6 py-24 bg-stone-900">
      <div className="flex items-center gap-4 mb-2">
        <div className="h-px w-12 bg-[#c96442]" />
        <p className="text-[#c96442] font-mono text-xs tracking-widest uppercase">
          What I do
        </p>
      </div>

      <h2 className="text-5xl md:text-6xl font-serif mb-6 max-w-2xl">
        <span className="text-white">Built to </span>
        <span className="text-[#c96442] italic">last</span>
        <span className="text-white">, not to demo.</span>
      </h2>

      <p className="text-stone-400 text-lg max-w-xl mb-16">
        Most of what I've built lives inside a company's stack, not a public
        repo — here's the backend, data, and frontend work behind it.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {data.work.map((item, i) => (
          <div
            key={item.title}
            className={`bg-stone-950 border border-stone-800 p-8 ${
              item.highlight ? "border-l-2 border-l-[#c96442] md:col-span-2" : ""
            }`}
          >
            <p className="text-stone-600 font-mono text-xs tracking-widest uppercase mb-4">
              {String(i + 1).padStart(2, "0")} / {item.tag}
            </p>
            <h3 className="text-2xl font-serif text-white mb-4">{item.title}</h3>
            <p className="text-stone-400 text-sm leading-relaxed mb-6 max-w-lg">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {item.stack.map((s) => (
                <span
                  key={s}
                  className="text-xs font-mono text-stone-300 border border-stone-700 rounded-full px-3 py-1"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}