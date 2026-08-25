import { useEffect, useState } from "react";
<<<<<<< HEAD

import LoadingScreen from "./components/LoadingScreen";

=======
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";

import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
<<<<<<< HEAD
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Education from "./components/Education";
=======
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
<<<<<<< HEAD
    }, 5000);
=======
    }, 1500);
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)

    return () => clearTimeout(timer);
  }, []);

<<<<<<< HEAD
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
=======
  return (
    <ThemeProvider>
      <CustomCursor />
      <div className="relative min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-500">
        <AnimatePresence mode="wait">
          {loading && <LoadingScreen key="loader" />}
        </AnimatePresence>

        <Navbar />
        <main className="relative z-10 flex flex-col">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
>>>>>>> a0deadb (feat: initialize project structure with core components, theme context, and asset files)
  );
}

export default App;