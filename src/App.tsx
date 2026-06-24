import { lazy, Suspense } from "react";
import { ThemeProvider } from "./components/ThemeProvider";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { LoadingScreen } from "./components/LoadingScreen";
import { BackToTop } from "./components/BackToTop";
import { Toaster } from "@/components/ui/toaster";

// Every section below the fold is code-split into its own chunk.
// The browser downloads them in parallel only after the hero is interactive.
const About          = lazy(() => import("./components/About").then(m => ({ default: m.About })));
const Skills         = lazy(() => import("./components/Skills").then(m => ({ default: m.Skills })));
const Services       = lazy(() => import("./components/Services").then(m => ({ default: m.Services })));
const Projects       = lazy(() => import("./components/Projects").then(m => ({ default: m.Projects })));
const Experience     = lazy(() => import("./components/Experience").then(m => ({ default: m.Experience })));
const Education      = lazy(() => import("./components/Education").then(m => ({ default: m.Education })));
const Certifications = lazy(() => import("./components/Certifications").then(m => ({ default: m.Certifications })));
const Testimonials   = lazy(() => import("./components/Testimonials").then(m => ({ default: m.Testimonials })));
const GitHubStats    = lazy(() => import("./components/GitHubStats").then(m => ({ default: m.GitHubStats })));
const Contact        = lazy(() => import("./components/Contact").then(m => ({ default: m.Contact })));
const Footer         = lazy(() => import("./components/Footer").then(m => ({ default: m.Footer })));

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <LoadingScreen />
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={<div className="min-h-[40vh]" aria-hidden />}>
            <About />
            <Skills />
            <Services />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <Testimonials />
            <GitHubStats />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <BackToTop />
      </div>
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
