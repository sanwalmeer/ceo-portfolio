
// The homepage. Sections appear in this order — move or remove a line to change it.
import Hero from "../components/sections/Hero";
import Introduction from "../components/sections/Introduction";
import Philosophy from "../components/sections/Philosophy";
import Journey from "../components/sections/Journey";
import Achievements from "../components/sections/Achievements";
import Projects from "../components/sections/Projects";
import Vision from "../components/sections/Vision";
import Press from "../components/sections/Press";
import Contact from "../components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <Philosophy />
      <Journey />
      <Achievements />
      <Projects />
      <Vision />
      <Press />
      <Contact />
    </>
  );
}
