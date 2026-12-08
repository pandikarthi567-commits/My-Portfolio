import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";

import Global3DBackground from "./components/Global3DBackground";
import Section3DWrapper from "./components/Section3DWrapper";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import SideProjects from "./components/SideProjects";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <Global3DBackground />
      <div className="relative min-h-screen bg-transparent selection:bg-amber-400/30 selection:text-amber-200">
        <AnimatePresence mode="wait">
          {loading && <LoadingScreen key="loader" />}
        </AnimatePresence>

        <Navbar />
        <main className="relative z-10 flex flex-col">
          <Hero />
          <Section3DWrapper>
            <FeaturedWork />
          </Section3DWrapper>
          <Section3DWrapper>
            <SideProjects />
          </Section3DWrapper>
          <Section3DWrapper>
            <Journey />
          </Section3DWrapper>
          <Section3DWrapper>
            <Contact />
          </Section3DWrapper>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
