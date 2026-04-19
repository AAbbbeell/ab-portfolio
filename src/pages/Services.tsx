import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import ServicesSection from "@/components/Services";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { generateBreadcrumbSchema } from "@/lib/seo";

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Services - Emeku Abel | Creative Graphic Designer"
        description="Explore branding, UI/UX, web design, motion graphics, and digital marketing services by Emeku Abel."
        keywords="services, branding, UI UX design, web design, motion graphics, digital marketing"
        url="https://abconnecttech.com/services"
        structuredData={generateBreadcrumbSchema([
          { name: "Home", url: "https://abconnecttech.com/" },
          { name: "Services", url: "https://abconnecttech.com/services" },
        ])}
      />

      <div className="min-h-screen bg-background">
        <Navigation />

        <main>
          <section className="pt-32 pb-8 bg-gradient-to-br from-background via-background to-primary/5">
            <div className="container mx-auto px-6 text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
                Services
              </h1>
              <p className="text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                A focused set of creative services designed to help your brand stand out and perform.
              </p>
            </div>
          </section>

          <ServicesSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Services;