import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Stack from './components/Stack.jsx'
import Contact from './components/Contact.jsx'

function App() {
  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Stack />
        <Contact />
      </main>
    </div>
  )
}

export default App