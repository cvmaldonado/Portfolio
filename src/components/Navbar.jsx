import { data } from '../data/portafolio'

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo / nombre */}
        <span className="font-mono text-emerald-400 font-bold tracking-widest text-sm uppercase">
          {data.name.split(' ')[0]}<span className="text-zinc-600">·dev</span>
        </span>

        {/* Links */}
        <div className="flex gap-8 text-sm text-zinc-400">
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <a href="#stack"      className="hover:text-white transition-colors">Stack</a>
          <a href="#contact"    className="hover:text-white transition-colors">Contact</a>
        </div>

      </div>
    </nav>
  )
}