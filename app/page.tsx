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
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <CurrentFocus />
      <Experience />
      <Projects />
      <Skills />
      <Timeline />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}