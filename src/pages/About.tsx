import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import AboutSection from "@/components/About";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { generateBreadcrumbSchema } from "@/lib/seo";

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="About - Emeku Abel | Creative Graphic Designer"
        description="Learn more about Emeku Abel, a creative designer focused on brand systems, UX thinking, and impactful visual storytelling."
        keywords="about Emeku Abel, creative designer profile, brand design specialist, UI UX designer"
        url="https://abconnecttech.com/about"
        structuredData={generateBreadcrumbSchema([
          { name: "Home", url: "https://abconnecttech.com/" },
          { name: "About", url: "https://abconnecttech.com/about" },
        ])}
      />

      <div className="min-h-screen bg-background">
        <Navigation />

        <main>
          <section className="pt-32 pb-8 bg-gradient-to-br from-background via-background to-primary/5">
            <div className="container mx-auto px-6 text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
                About Me
              </h1>
              <p className="text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Strategy-first creative design with a focus on building memorable digital and brand experiences.
              </p>
            </div>
          </section>

          <AboutSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default About;
