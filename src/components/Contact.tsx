import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal({ threshold: 0.1 });
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isSending) return;

    setIsSending(true);

    const recipient = 'emekuabel@gmail.com';
    const subject = encodeURIComponent(`New portfolio inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    toast({
      title: 'Email Draft Opened',
      description: 'Your email app should open with a prefilled message.',
    });

    setFormData({ name: '', email: '', message: '' });
    setIsSending(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div ref={headerRef} className={`text-center mb-16 scroll-fade-in ${headerVisible ? 'is-visible' : ''}`}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              Let's <span className="gradient-text">Work</span> Together
            </h2>
            <p className="text-xl text-foreground/90 max-w-2xl mx-auto">
              Ready to bring your vision to life? Let's discuss your project and create something amazing together.
            </p>
          </div>
          
          <div ref={contentRef} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 scroll-reveal ${contentVisible ? 'is-visible' : ''}`}>
            <div className="slide-up">
              <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-foreground/90">emekuabel@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-foreground/90">+234 814 387 1768</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-foreground/90">Ondo State, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="slide-up delay-200">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="smooth-transition"
                  />
                </div>
                
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="smooth-transition"
                  />
                </div>
                
                <div>
                  <Textarea
                    name="message"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="smooth-transition"
                  />
                </div>
                
                <Button 
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-xl smooth-transition"
                >
                  {isSending ? 'Opening Email...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;