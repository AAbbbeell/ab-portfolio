const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-bg relative overflow-hidden">
      {/* Floating elements for visual interest */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl float-animation"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-white/10 rounded-full blur-xl float-animation delay-300"></div>
      
      <div className="container mx-auto px-6 text-center text-white">
        <div className="slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Creative
            <span className="block text-white/90">Designer</span>
          </h1>
        </div>
        
        <div className="slide-up delay-200">
          <p className="text-xl md:text-2xl mb-8 text-white/80 max-w-3xl mx-auto leading-relaxed">
            Crafting beautiful digital experiences through innovative design and creative storytelling
          </p>
        </div>
        
        <div className="slide-up delay-300">
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-white/90 smooth-transition"
            >
              View My Work
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="border border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 smooth-transition"
            >
              Get In Touch
            </button>
          </div>
        </div>
        
        <div className="slide-up delay-400 mt-12">
          <div className="animate-bounce">
            <svg className="w-6 h-6 mx-auto text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;