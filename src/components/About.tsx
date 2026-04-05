import bgHerooo from "@/assets/bg-herooo.jpeg";
import { Download, Award, Target, Heart } from "lucide-react";
import { useScrollReveal } from '@/hooks/useScrollReveal';

const About = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal({ threshold: 0.1 });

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
      <div className="absolute inset-0 bg-black/70 z-10"></div>

      <div className="container mx-auto px-6 relative z-20">
        <div ref={contentRef} className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 scroll-reveal ${contentVisible ? 'is-visible' : ''}`}>
          
          {/* Profile Image - Left Side */}
          <div className="flex-shrink-0 slide-up">
            <div className="relative">
              {/* White blob/cutout shape behind the image */}
              <div className="absolute -inset-4 bg-white/10 rounded-[40%_60%_50%_50%/60%_40%_60%_40%] blur-sm"></div>
              <div className="relative w-72 h-96 md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem] overflow-hidden rounded-[40%_60%_50%_50%/60%_40%_60%_40%]">
                <div className="w-full h-full bg-gradient-to-br from-primary/30 to-purple-600/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 border-2 border-white/40 rounded-2xl mx-auto mb-6 flex items-center justify-center bg-white/10 backdrop-blur-sm">
                      <span className="text-white text-5xl font-bold">EA</span>
                    </div>
                    <p className="text-white/60 text-sm">Creative Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content - Right Side */}
          <div className="flex-1 slide-up delay-200">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-8">
              Hey, I'm <span className="italic font-serif">Abel,</span> and I'm a firm believer that great design is for{" "}
              <span className="text-primary">everyone.</span>
            </h2>

            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-10">
              That's why I'm passionate about sharing the knowledge, skills, and insights I've gained from growing a successful design career over 5 years and working with brands that demand excellence.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              {highlights.map((highlight, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all duration-300"
                >
                  <highlight.icon className="h-7 w-7 text-primary mb-3" strokeWidth={1.5} />
                  <h3 className="text-base font-semibold text-white mb-1">
                    {highlight.title}
                  </h3>
                  <p className="text-sm text-white/50">
                    {highlight.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <button
              onClick={() => {
                // Add your resume download link here
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 font-semibold hover:scale-105"
            >
              <Download className="h-5 w-5" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
