import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import ContactSection from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { generateBreadcrumbSchema } from "@/lib/seo";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Contact - Emeku Abel | Creative Graphic Designer"
        description="Get in touch with Emeku Abel for branding, UI/UX design, and creative project collaborations."
        keywords="contact Emeku Abel, graphic design inquiry, UI UX design contact, branding services"
        url="https://abconnecttech.com/contact"
        structuredData={generateBreadcrumbSchema([
          { name: "Home", url: "https://abconnecttech.com/" },
          { name: "Contact", url: "https://abconnecttech.com/contact" },
        ])}
      />

      <div className="min-h-screen bg-background">
        <Navigation />

        <main>
          <section className="pt-32 pb-8 bg-gradient-to-br from-background via-background to-primary/5">
            <div className="container mx-auto px-6 text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
                Contact Me
              </h1>
              <p className="text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Share your idea and let&apos;s turn it into a standout visual experience.
              </p>
            </div>
          </section>

          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Contact;