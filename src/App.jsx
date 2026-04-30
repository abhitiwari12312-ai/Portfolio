import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Services from './components/Services';
import Contact from './components/Contact';
import AnimatedGridBackground from './components/AnimatedGridBackground';

function App() {
  return (
    <div className="min-h-screen bg-[#111827] text-white relative">
      <AnimatedGridBackground />
      <Navbar />
      <main className="flex flex-col gap-24 pb-24 relative z-10">
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Projects />
        <Services />
        <Contact />
      </main>
      <footer className="py-8 text-center border-t border-white/5 text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Abhishek Tiwari. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
