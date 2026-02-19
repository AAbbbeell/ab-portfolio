import bgHerooo from "@/assets/bg-herooo.jpeg";
import { Download, Award, Target, Heart } from "lucide-react";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const About = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal({ threshold: 0.1 });

  const skills = [
    "Brand Identity",
    "UI/UX Design", 
    "Print Design",
    "Digital Illustration",
    "Web Design",
    "Motion Graphics"
  ];

  const highlights = [
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering exceptional quality in every project"
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "Focused on achieving measurable business outcomes"
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Deeply passionate about design and creative problem-solving"
    }
  ];

  return (
    <section
      id="about"
      className="py-20 bg-background text-foreground relative overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${bgHerooo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(6px)",
          zIndex: 0,
        }}
        aria-hidden="true"
      ></div>
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      <div className="container mx-auto px-6 relative z-20">
        {/* Header */}
        <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            About Me
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Transforming ideas into visually stunning realities
          </p>
        </div>

        <div ref={contentRef} className={`flex flex-col lg:flex-row items-center gap-16 scroll-reveal ${contentVisible ? 'is-visible' : ''}`}>
          {/* About Content */}
          <div className="flex-1 order-2 lg:order-1">
            <div className="slide-up">
              <p className="text-lg mb-6 leading-relaxed text-white/90">
                I'm a passionate graphic designer with over 5 years of experience creating 
                compelling visual stories that connect brands with their audiences. My approach 
                combines strategic thinking with creative excellence to deliver designs that 
                not only look beautiful but also drive results.
              </p>
              <p className="text-lg mb-8 leading-relaxed text-white/90">
                When I'm not designing, you can find me exploring new creative techniques, 
                traveling for inspiration, or collaborating with other creative professionals 
                to push the boundaries of what's possible in design.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300"
                  >
                    <highlight.icon className="h-8 w-8 text-white mb-3" strokeWidth={1.5} />
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-sm text-white/70">
                      {highlight.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Skills */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-4">Core Competencies</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {skills.map((skill, index) => (
                    <div
                      key={skill}
                      className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3 text-center hover:bg-white/20 transition-all duration-300 slide-up delay-${index * 100 + 200}`}
                    >
                      <span className="text-sm font-medium text-white">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => {
                  // Add your resume download link here
                  console.log('Download resume');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary rounded-lg hover:bg-white/90 transition-all duration-300 font-semibold hover:scale-105"
              >
                <Download className="h-5 w-5" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Profile Card */}
          <div className="slide-up delay-300 mb-10 lg:mb-0 order-1 lg:order-2">
            <div className="relative">
              <div className="w-80 h-80 mx-auto gradient-bg rounded-3xl rotate-6 float-animation"></div>
              <div className="absolute inset-0 w-80 h-80 mx-auto bg-card rounded-3xl -rotate-3 shadow-2xl flex items-center justify-center border-2 border-white/20 backdrop-blur-sm">
                <div className="text-center">
                  <div className="w-32 h-32 border-2 border-primary rounded-2xl mx-auto mb-6 flex items-center justify-center bg-gradient-to-br from-primary/20 to-purple-600/20 backdrop-blur-sm">
                    <span className="text-foreground text-4xl font-bold">EA</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">Emeku Abel</h3>
                  <p className="text-muted-foreground mb-4">Creative Designer</p>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-muted-foreground">Available for projects</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;