import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";
import { useEffect } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";

export default function App() {
  useEffect(() => {
    const savedTheme = localStorage.getItem("atsari-theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  return (
    <div className="font-[var(--font-sans)] text-gray-500 bg-white antialiased selection:bg-indigo-100 selection:text-indigo-900 dark:bg-[#0f0f14] dark:text-[#a1a1aa]">
      <FloatingButtons />
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Pricing />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
      <SpeedInsights />
    </div>
  );
}
