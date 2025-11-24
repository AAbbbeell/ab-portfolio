import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import PortfolioPreview from "../components/PortfolioPreview";
import About from "../components/About";
import Skills from "../components/Skills";
import Qualifications from "../components/Qualifications";
import ProjectCTA from "../components/ProjectCTA";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      <Hero />
      <PortfolioPreview />
      <About />
      <Skills />
      <Qualifications />
      <ProjectCTA />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
