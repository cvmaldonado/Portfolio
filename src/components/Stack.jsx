import { data } from "../data/portafolio.js";

export default function Stack() {
  return (
    <section id="stack" className="max-w-5xl mx-auto px-6 py-24 bg-stone-900">
      <div className="flex items-center gap-4 mb-2">
        <div className="h-px w-12 bg-[#c96442]" />
        <p className="text-[#c96442] font-mono text-xs tracking-widest uppercase">
          Toolkit
        </p>
      </div>
      <h2 className="text-3xl font-bold mb-12 text-white">Technologies</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(data.stack).map(([category, items]) => (
          <div
            key={category}
            className="bg-stone-950 border border-stone-800 p-6 hover:border-stone-700 transition-colors"
          >
            <p className="text-stone-300 text-sm font-mono uppercase tracking-widest mb-4">
              {category}
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="text-xs text-stone-300 border border-stone-700 px-3 py-1 hover:border-[#c96442] hover:text-[#c96442] transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}