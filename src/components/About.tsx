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
    <section id="about" className="py-20 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I'm a passionate graphic designer with over 5 years of experience creating 
              compelling visual stories that connect brands with their audiences. My approach 
              combines strategic thinking with creative excellence to deliver designs that 
              not only look beautiful but also drive results.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              When I'm not designing, you can find me exploring new creative techniques, 
              traveling for inspiration, or collaborating with other creative professionals 
              to push the boundaries of what's possible in design.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className={`bg-background rounded-lg p-4 text-center slide-up delay-${index * 100 + 200}`}
                >
                  <span className="text-sm font-medium text-foreground">{skill}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="slide-up delay-300">
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-primary to-purple-accent rounded-3xl rotate-6 float-animation"></div>
              <div className="absolute inset-0 w-80 h-80 mx-auto bg-background rounded-3xl -rotate-3 shadow-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 gradient-bg rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">JD</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Jane Doe</h3>
                  <p className="text-muted-foreground">Creative Designer</p>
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