import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import PreLoader from "./components/PreLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import ProjectsDetails from "./components/ProjectsDetails";
import AllProjects from "./pages/AllProjects";
import ParticleBackground from "./canvas/ParticleBackground";
import About from "./components/About";
import TechStack from "./components/TechStack";
import ContactComponent from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import PageTransition from "./components/PageTransition";
// IMPORT THE BUTTON HERE
import WhatsAppButton from "./components/WhatsAppButton";

// Main Landing Page Layout
function HomeLayout() {
  return (
    <div className="w-full relative">
      <Hero />
      <About />
      <div id="skills">
        <TechStack />
      </div>
      <div id="projects">
        <Projects />
      </div>
      <ContactComponent />
      <Footer />
    </div>
  );
}

// Route Handler
function RouteManager() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomeLayout />
              </PageTransition>
            }
          />
          <Route
            path="/projects"
            element={
              <PageTransition>
                <AllProjects />
              </PageTransition>
            }
          />
          <Route
            path="/project/:id"
            element={
              <PageTransition>
                <ProjectsDetails />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <main className="bg-slate-dark text-primary select-none min-h-screen selection:bg-accent selection:text-danger relative overflow-x-hidden">
        <AnimatePresence mode="wait">
          {isLoading && <PreLoader key="PreLoader" />}
        </AnimatePresence>

        <div
          aria-hidden={isLoading}
          className={isLoading ? "h-screen overflow-hidden" : ""}
        >
          {!isLoading && (
            <>
              {/* The Global Particle Background sits at z-0 */}
              <div className="fixed inset-0 z-0 pointer-events-none">
                <ParticleBackground />
              </div>

              {/* The rest of the site sits on top at z-10 */}
              <div className="relative z-10">
                <ScrollProgress />
                <CustomCursor />
                <RouteManager />
                {/* Global floating elements placed here */}
                <BackToTop />
                <WhatsAppButton /> {/* PLACE THE BUTTON HERE */}
              </div>
            </>
          )}
        </div>
      </main>
    </BrowserRouter>
  );
}

export default App;
