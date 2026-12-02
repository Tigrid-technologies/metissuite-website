import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Header from "./components/shared/Header";
import Footer from "./components/shared/Footer";
import Pattern from "./components/shared/Pattern";
import ParticleNetwork from "./components/shared/ParticleNetwork";
import {
  TopScrollIndicator,
  FloatingScrollToTop,
} from "./components/shared/ScrollProgress";
import Home from "./Pages/Home";
import Pricing from "./Pages/Pricing";
import Contact from "./Pages/Contact";
import ClientResults from "./Pages/ClientResults";
import BookWalkthrough from "./Pages/BookWalkthrough";
import HowItWorks from "./Pages/HowItWorks";
import Services from "./Pages/Services";
import ClipWipeCurtain from "./components/shared/ClipWipeCurtain";

// Direct animated page routes without using <Outlet />
const AnimatedPages = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <ClipWipeCurtain key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/services" element={<Services />} />
          <Route path="/what-we-do" element={<Services />} />
          <Route path="/client-results" element={<ClientResults />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book-walkthrough" element={<BookWalkthrough />} />
        </Routes>
      </ClipWipeCurtain>
    </AnimatePresence>
  );
};

const App = () => {
  return (
    <Router>
      <div className="relative flex flex-col min-h-screen bg-midnight">
        {/* Top-of-page animated gradient scroll progress bar */}
        <TopScrollIndicator />

        {/* Floating circular scroll-to-top button */}
        <FloatingScrollToTop />

        {/* Background ambient grid pattern & global interactive particle network */}
        <Pattern />
        <ParticleNetwork />

        {/* Global Fixed Header */}
        <Header />

        {/* Main Content Area (No Outlet Used) */}
        <main className="relative z-10 flex-1 pt-21">
          <AnimatedPages />
        </main>

        {/* Global Modern Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;
