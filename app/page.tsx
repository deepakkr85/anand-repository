import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import StatsBand from "./components/StatsBand";
import About from "./components/About";
import CurrentMandate from "./components/CurrentMandate";
import Journey from "./components/Journey";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Interests from "./components/Interests";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-ink-950 text-bone-100 min-h-screen relative">
      <Navigation />
      <Hero />
      <StatsBand />
      <About />
      <CurrentMandate />
      <Journey />
      <Expertise />
      <Projects />
      <Education />
      <Interests />
      <Contact />
      <Footer />
    </main>
  );
}
