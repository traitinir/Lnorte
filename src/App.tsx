import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ScrollProgress } from "./components/effects/ScrollProgress";
import { CustomCursor } from "./components/effects/CustomCursor";
import { AnimationPlayback } from "./components/effects/AnimationPlayback";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { Hero } from "./components/sections/Hero";
import { Plans } from "./components/sections/Plans";
import { Coverage } from "./components/sections/Coverage";
import { Technology } from "./components/sections/Technology";
import { Benefits } from "./components/sections/Benefits";
import { Experience } from "./components/sections/Experience";
import { About } from "./components/sections/About";
import { FAQ } from "./components/sections/FAQ";
import { CTA } from "./components/sections/CTA";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido principal
      </a>
      <ScrollProgress />
      <CustomCursor />
      <AnimationPlayback />
      <div className="site-noise" aria-hidden="true" />
      <Navbar />
      <main id="contenido">
        <Hero />
        <Plans />
        <Coverage />
        <Technology />
        <Benefits />
        <Experience />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
