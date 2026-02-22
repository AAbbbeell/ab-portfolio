import { useEffect } from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import Statistics from "../components/Statistics";
import About from "../components/About";
import Services from "../components/Services";
import Skills from "../components/Skills";
import PortfolioPreview from "../components/PortfolioPreview";
import Process from "../components/Process";
import Qualifications from "../components/Qualifications";
import Testimonials from "../components/Testimonials";
import CTABanner from "../components/CTABanner";
import FAQ from "../components/FAQ";
import ProjectCTA from "../components/ProjectCTA";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      <Hero />
      <Statistics />
      <About />
      <Services />
      <Skills />
      <PortfolioPreview />
      <Process />
      <Qualifications />
      <Testimonials />
      <CTABanner />
      <FAQ />
      <ProjectCTA />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;