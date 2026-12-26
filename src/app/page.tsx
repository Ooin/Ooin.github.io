import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import GameJams from "@/components/GameJams";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import SectionRail from "@/components/SectionRail";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0">
          <Hero />
          <main id="main">
            <About />
            <Achievements />
            <Skills />
            <Experience />
            <Projects />
            <GameJams />
            <Education />
          </main>
        </div>
        <SectionRail />
      </div>
      <Footer />
    </>
  );
}
