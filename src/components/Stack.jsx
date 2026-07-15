import { data } from "../data/portafolio.js";

export default function Stack() {
  return (
    <section id="stack" className="max-w-5xl mx-auto px-6 py-24">
      {/* Header */}
      <div className="flex items-center gap-4 mb-2">
        <div className="h-px w-12 bg-emerald-400" />
        <p className="text-emerald-400 font-mono text-xs tracking-widest uppercase">
          Toolkit
        </p>
      </div>
      <h2 className="text-3xl font-bold mb-12">Technologies</h2>

      {/* Grid de categorías */}
      <div className="flex flex-wrap gap-4">
        {Object.entries(data.stack).map(([category, items], index, array) => (
          <div key={category} className={
            `bg-zinc-950 p-6 hover:bg-zinc-900 transition-colors ${index === array.length - 1 ? "lg:col-span-2" : ""}`}>
            {/* Nombre de categoría */}
            <p className="flex-1 min-w-[280px] bg-zinc-950 p-6">
              {category}
            </p>

            {/* Items como badges */}
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="text-xs text-zinc-300 border border-zinc-700 px-3 py-1 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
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
