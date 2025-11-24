import bgHerooo from "@/assets/bg-herooo.jpeg";

const About = () => {
  const skills = [
    "Brand Identity",
    "UI/UX Design", 
    "Print Design",
    "Digital Illustration",
    "Web Design",
    "Motion Graphics"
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

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-10 relative z-20">
        {/* About Content */}
        <div className="flex-1 order-2 md:order-1">
          <div className="slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              About Me
            </h2>
            <p className="text-lg mb-6 leading-relaxed text-white">
              I'm a passionate graphic designer with over 5 years of experience creating 
              compelling visual stories that connect brands with their audiences. My approach 
              combines strategic thinking with creative excellence to deliver designs that 
              not only look beautiful but also drive results.
            </p>
            <p className="text-lg mb-8 leading-relaxed text-white">I
              When I'm not designing, you can find me exploring new creative techniques, 
              traveling for inspiration, or collaborating with other creative professionals 
              to push the boundaries of what's possible in design.git
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className={`bg-background border border-foreground/20 rounded-lg p-4 text-center slide-up delay-${index * 100 + 200}`}
                >
                  <span className="text-sm font-medium text-foreground">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Profile Card */}
        <div className="slide-up delay-300 mb-10 md:mb-0 order-1 md:order-2">
          <div className="relative">
            <div className="w-80 h-80 mx-auto gradient-bg rounded-3xl rotate-6 float-animation"></div>
            <div className="absolute inset-0 w-80 h-80 mx-auto bg-background rounded-3xl -rotate-3 shadow-2xl flex items-center justify-center border">
              <div className="text-center">
                <div className="w-24 h-24 border-2 border-primary rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <span className="text-foreground text-2xl font-bold">EA</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Emeku Abel</h3>
                <p className="text-muted-foreground">Creative Designer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
113e5