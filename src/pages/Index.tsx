import { useEffect } from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import Statistics from "../components/Statistics";
import About from "../components/About";
import Services from "../components/Services";
import Skills from "../components/Skills";
import PortfolioPreview from "../components/PortfolioPreview";
import SoftwareProjects from "../components/SoftwareProjects";
import Process from "../components/Process";
import Qualifications from "../components/Qualifications";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import ProjectCTA from "../components/ProjectCTA";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import SEO from "@/components/SEO";
import {
  generateOrganizationSchema,
  generatePersonSchema,
  generateProfessionalServiceSchema,
  generateSiteNavigationSchema,
  generateWebsiteSchema,
} from "@/lib/seo";

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Emeku Abel - Creative Graphic Designer | Portfolio"
        description="Creative graphic designer specializing in brand identity, UI/UX design, and digital illustrations. View my portfolio of innovative design solutions and creative work."
        keywords="graphic designer, brand identity, UI/UX design, digital illustration, creative design, portfolio, Emeku Abel, logo design, web design"
        url="https://abconnecttech.com/"
        structuredData={[
          generateWebsiteSchema(),
          generateOrganizationSchema(),
          generateSiteNavigationSchema(),
          generatePersonSchema(),
          generateProfessionalServiceSchema(),
        ]}
      />
      
      <main className="min-h-screen flex flex-col">
        <Navigation />
        <Hero />
        <Statistics />
        <About />
        <Services />
        <Skills />
        <SoftwareProjects />
        <PortfolioPreview />
        <Process />
        <Qualifications />
        <Testimonials />
        <FAQ />
        <ProjectCTA />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;