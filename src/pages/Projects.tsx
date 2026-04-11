import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { generateBreadcrumbSchema } from "@/lib/seo";

const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="Projects - Creative Portfolio | UI/UX Designer & Brand Specialist"
        description="Explore my portfolio of creative projects including branding, UI/UX design, web design, and digital illustrations. See detailed case studies and project outcomes."
        keywords="portfolio, projects, UI UX design, branding, web design, case studies, creative work"
        url="https://abconnecttech.com/projects"
        structuredData={generateBreadcrumbSchema([
          { name: 'Home', url: 'https://abconnecttech.com/' },
          { name: 'Projects', url: 'https://abconnecttech.com/projects' },
        ])}
      />
      
      <div className="min-h-screen bg-background">
        <Navigation />
        
        <main>
          {/* Page Header */}
          <section className="pt-32 pb-12 bg-gradient-to-br from-background via-background to-primary/5">
            <div className="container mx-auto px-6 text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
                My Projects
              </h1>
              <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
                Discover my creative journey through a comprehensive collection of projects. 
                From brand identities to digital experiences, each project tells a unique story 
                of problem-solving and creative innovation.
              </p>
            </div>
          </section>

          {/* Portfolio Section */}
          <Portfolio />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Projects;