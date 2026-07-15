import { data } from '../data/portafolio'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-stone-900/80 backdrop-blur-sm border-b border-stone-800">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">

        <span className="font-mono text-[#c96442] font-bold tracking-widest text-sm uppercase">
          {data.name.split(' ')[0]}<span className="text-stone-600">·dev</span>
        </span>

        <div className="flex gap-8 text-sm text-stone-400">
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#stack"      className="hover:text-white transition-colors">Stack</a>
          <a href="#contact"    className="hover:text-white transition-colors">Contact</a>
        </div>

      </div>
    </nav>
  )
}