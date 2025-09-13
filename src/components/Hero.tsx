import bgHeroo from "@/assets/bg-heroo.jpeg";
import { HeroButton } from "@/components/ui/hero-buttons";
import Typing from "@/components/ui/Typing";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Blurry background image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: `url(${bgHeroo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(3px)",
          zIndex: 0,
        }}
        aria-hidden="true"
      ></div>

      {/* Overlay to darken the background if needed */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>

      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-foreground/10 rounded-full blur-xl float-animation z-20"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-foreground/10 rounded-full blur-xl float-animation delay-300 z-20"></div>
      
      <div className="container mx-auto px-6 text-center text-foreground relative z-20">
        <div className="slide-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <Typing
                words={["Creative Designer"]}
                speed={120}
                pause={1200}
                className="inline-block whitespace-pre-line"
              />
            </h1>
        </div>
        
        <div className="slide-up delay-200">
          <p className="text-xl md:text-2xl mb-8 text-foreground/90 max-w-3xl mx-auto leading-relaxed">
            Crafting beautiful digital experiences through innovative design and creative storytelling
          </p>
        </div>
        
        <div className="slide-up delay-300">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <HeroButton
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </HeroButton>
            <HeroButton
              variant="secondary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </HeroButton>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;