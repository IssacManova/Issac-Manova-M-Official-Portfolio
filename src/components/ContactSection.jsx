import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { ref: headRef, isVisible: headVisible } = useScrollReveal();
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setIsSubmitting(false);
      e.target.reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">

        {/* Heading */}
        <div
          ref={headRef}
          className={`text-center mb-12 reveal-hidden ${headVisible ? "reveal-visible" : ""}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <span className="section-title-line mt-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach
            out. I&apos;m always open to discussing new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Left — contact info */}
          <div
            ref={leftRef}
            className={`space-y-8 reveal-hidden from-left ${leftVisible ? "reveal-visible" : ""}`}
          >
            <h3 className="text-2xl font-semibold">Contact Information</h3>

            <div className="space-y-6">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  display: "issacmanovamanoharan@gmail.com",
                  href: "mailto:issacmanovamanoharan@gmail.com",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  display: "+91 88705 87202",
                  href: "tel:+918870587202",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  display: "Coimbatore, Tamil Nadu, India",
                  href: null,
                },
              ].map(({ icon: Icon, label, display, href }, i) => (
                <div
                  key={label}
                  className={`flex items-start space-x-4 reveal-hidden ${leftVisible ? "reveal-visible" : ""}`}
                  style={{ transitionDelay: leftVisible ? `${i * 100}ms` : "0ms" }}
                >
                  <div className="p-3 rounded-full bg-primary/10 transition-all duration-300 hover:bg-primary/20 hover:scale-110">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium">{label}</h4>
                    {href ? (
                      <a
                        href={href}
                        className="text-muted-foreground hover:text-primary transition-colors duration-300"
                      >
                        {display}
                      </a>
                    ) : (
                      <span className="text-muted-foreground">{display}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="pt-4">
              <h4 className="font-medium mb-4">Connect With Me</h4>
              <div className="flex space-x-5">
                <a
                  href="https://www.linkedin.com/in/issac-manova-m/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon text-foreground/70"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="https://github.com/IssacManova"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon text-foreground/70"
                >
                  <Github size={24} />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon text-foreground/70"
                >
                  <Instagram size={24} />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon text-foreground/70"
                >
                  <Youtube size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div
            ref={rightRef}
            className={`bg-card p-8 rounded-xl shadow-xs reveal-hidden from-right ${rightVisible ? "reveal-visible" : ""
              }`}
          >
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              {[
                { id: "name", label: "Your Name", type: "text", placeholder: "Your Name" },
                { id: "email", label: "Your Email", type: "email", placeholder: "example@gmail.com" },
              ].map(({ id, label, type, placeholder }, i) => (
                <div
                  key={id}
                  className={`reveal-hidden ${rightVisible ? "reveal-visible" : ""}`}
                  style={{ transitionDelay: rightVisible ? `${i * 80 + 100}ms` : "0ms" }}
                >
                  <label htmlFor={id} className="block text-sm font-medium mb-2">
                    {label}
                  </label>
                  <input
                    type={type}
                    id={id}
                    name={id}
                    required
                    className="fancy-input w-full px-4 py-3 rounded-md border border-input bg-background"
                    placeholder={placeholder}
                  />
                </div>
              ))}

              <div
                className={`reveal-hidden ${rightVisible ? "reveal-visible" : ""} delay-300`}
              >
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="fancy-input w-full px-4 py-3 rounded-md border border-input bg-background resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <div
                className={`reveal-hidden ${rightVisible ? "reveal-visible" : ""} delay-400`}
              >
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "cosmic-button w-full flex items-center justify-center gap-2",
                    isSubmitting && "opacity-70 cursor-not-allowed"
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
