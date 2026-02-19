import bgHeroo from "@/assets/bg-heroo.jpeg";
import { HeroButton } from "@/components/ui/hero-buttons";
import Typing from "@/components/ui/Typing";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background image with blur */}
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
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-primary/30 z-10" />

      {/* Animated particles */}
      <div className="absolute inset-0 z-15">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white/60 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-white/40 rounded-full animate-pulse delay-100" />
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-white/50 rounded-full animate-pulse delay-200" />
        <div className="absolute top-60 left-1/4 w-1 h-1 bg-white/30 rounded-full animate-pulse delay-300" />
        <div className="absolute bottom-60 right-1/4 w-2 h-2 bg-white/40 rounded-full animate-pulse delay-400" />
      </div>

      {/* Floating gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl float-animation z-20" />
      <div className="absolute bottom-32 right-16 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl float-animation delay-300 z-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl float-animation delay-500 z-20" />
      
      {/* Content */}
      <div className="container mx-auto px-6 text-center text-white relative z-30">
        {/* Availability badge */}
        <div className="slide-up mb-6">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
            <span className="text-sm font-medium">Available for freelance work</span>
          </div>
        </div>

        {/* Main heading with typing animation */}
        <div className="slide-up delay-100">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            <Typing
              words={["AB The Creative Designer"]}
              speed={120}
              pause={1200}
              className="inline-block whitespace-pre-line bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-purple-200"
            />
          </h1>
        </div>
        
        {/* Subtitle */}
        <div className="slide-up delay-200">
          <p className="text-xl md:text-2xl mb-12 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Crafting beautiful digital experiences through innovative design and creative storytelling.
          </p>
        </div>
        
        {/* CTA buttons */}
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