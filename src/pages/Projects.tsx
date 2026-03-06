import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";

const Projects = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Projects - Creative Portfolio | UI/UX Designer & Brand Specialist</title>
        <meta name="description" content="Explore my portfolio of creative projects including branding, UI/UX design, web design, and digital illustrations. See detailed case studies and project outcomes." />
        <meta name="keywords" content="portfolio, projects, UI UX design, branding, web design, case studies, creative work" />
        <link rel="canonical" href="https://abconnectportfolio.vercel.app/projects" />
        
        <meta property="og:title" content="Projects - Emeku Abel Portfolio" />
        <meta property="og:description" content="Explore creative projects including branding, UI/UX design, web design, and digital illustrations." />
        <meta property="og:url" content="https://abconnectportfolio.vercel.app/projects" />
        
        <meta name="twitter:title" content="Projects - Emeku Abel Portfolio" />
        <meta name="twitter:description" content="Explore creative projects including branding, UI/UX design, web design, and digital illustrations." />
      </Helmet>
      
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