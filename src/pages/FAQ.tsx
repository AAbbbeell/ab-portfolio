import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import FAQSection from "@/components/FAQ";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { generateBreadcrumbSchema } from "@/lib/seo";

const FAQ = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="FAQ - Emeku Abel | Creative Graphic Designer"
        description="Find answers to common questions about working with Emeku Abel, including process, timelines, pricing, and support."
        keywords="FAQ, design process, project timeline, pricing, support, Emeku Abel"
        url="https://abconnecttech.com/faq"
        structuredData={generateBreadcrumbSchema([
          { name: "Home", url: "https://abconnecttech.com/" },
          { name: "FAQ", url: "https://abconnecttech.com/faq" },
        ])}
      />

      <div className="min-h-screen bg-background">
        <Navigation />

        <main>
          <section className="pt-32 pb-8 bg-gradient-to-br from-background via-background to-primary/5">
            <div className="container mx-auto px-6 text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Quick answers to the most common questions about my process, timelines, and collaboration.
              </p>
            </div>
          </section>

          <FAQSection />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default FAQ;