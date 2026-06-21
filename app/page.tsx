import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import CurrentFocus from "../components/CurrentFocus";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Timeline from "../components/Timeline";
import Resume from "../components/Resume";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060d1a] text-[#e2e8f0]">
      <Navbar />
      <Hero />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <About />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <CurrentFocus />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <Experience />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <Projects />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <Skills />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <Timeline />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <Resume />
      <div className="max-w-5xl mx-auto">
        <hr className="border-white/5" />
      </div>
      <Contact />
      <Footer />
    </main>
  );
}