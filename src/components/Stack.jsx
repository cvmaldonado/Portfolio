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

      <h2 className="text-5xl md:text-6xl font-serif mb-4">
        <span className="text-white">The </span>
        <span className="text-[#c96442] italic">stack</span>
        <span className="text-white"></span>
      </h2>

      <p className="text-stone-400 text-lg mb-16 max-w-xl">
        The tools behind what's in <span className="text-stone-200">Work</span>{" "}
        — not a wishlist, things I use week to week.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
        {Object.entries(data.stack).map(([category, items]) => (
          <div key={category}>
            <p className="text-[#c96442] font-mono text-xs tracking-widest uppercase mb-3 pb-3 border-b border-stone-800">
              {category}
            </p>
            <ul className="space-y-3">
              {items.map((item, i) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span className="text-stone-600 font-mono text-xs w-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-stone-200 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
