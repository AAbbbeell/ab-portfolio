import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import PortfolioPreview from "../components/PortfolioPreview";
import About from "../components/About";
import Skills from "../components/Skills";
import Qualifications from "../components/Qualifications";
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
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
