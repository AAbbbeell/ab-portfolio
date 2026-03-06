import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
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
    <>
      <Helmet>
        <title>Emeku Abel - Creative Graphic Designer | Portfolio</title>
        <meta name="description" content="Creative graphic designer specializing in brand identity, UI/UX design, and digital illustrations. View my portfolio of innovative design solutions and creative work." />
        <meta name="keywords" content="graphic designer, brand identity, UI/UX design, digital illustration, creative design, portfolio, Emeku Abel, logo design, web design" />
        <link rel="canonical" href="https://abconnectportfolio.vercel.app/" />
        
        <meta property="og:title" content="Emeku Abel - Creative Graphic Designer Portfolio" />
        <meta property="og:description" content="Professional graphic design portfolio showcasing branding, UI/UX, and creative digital solutions by Emeku Abel." />
        <meta property="og:url" content="https://abconnectportfolio.vercel.app/" />
        
        <meta name="twitter:title" content="Emeku Abel - Creative Graphic Designer" />
        <meta name="twitter:description" content="Creative graphic designer specializing in brand identity, UI/UX design, and digital illustrations." />
      </Helmet>
      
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
    </>
  );
};

export default Index;