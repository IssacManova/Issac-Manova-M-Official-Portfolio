import { MapPin, GraduationCap, Zap, Code2, BrainCircuit, Atom } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const QUICK_FACTS = [
  { icon: MapPin, text: "Coimbatore, India" },
  { icon: GraduationCap, text: "BE CSE · 2023–2027" },
  { icon: Zap, text: "CGPA 7.97" },
];

const cards = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building performant, scalable applications with React, Next.js, Node.js, FastAPI and cloud-first architectures.",
    gradient: "from-blue-500/10 to-violet-500/10",
    border: "hover:border-blue-400/50",
    glow: "hover:shadow-blue-500/15",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "Designing intelligent pipelines with PyTorch and ML techniques to turn raw data into smart, decision-making systems.",
    gradient: "from-purple-500/10 to-pink-500/10",
    border: "hover:border-purple-400/50",
    glow: "hover:shadow-purple-500/15",
  },
  {
    icon: Atom,
    title: "Quantum Computing",
    description:
      "Experimenting with Qiskit and quantum algorithms — Grover's search, QRNG — to prototype next-generation solutions.",
    gradient: "from-cyan-500/10 to-violet-500/10",
    border: "hover:border-cyan-400/50",
    glow: "hover:shadow-cyan-500/15",
  },
];

export const AboutSection = () => {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal();
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 px-4 relative">
      <style>{`
        @keyframes avatarRing {
          0%,100% { transform: rotate(0deg);   }
          50%      { transform: rotate(180deg); }
        }
        .avatar-ring {
          animation: avatarRing 8s linear infinite;
        }
        .about-card {
          transition: transform 0.3s ease, box-shadow 0.35s ease, border-color 0.3s ease;
        }
        .about-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 12px 36px hsl(var(--primary)/0.15);
        }
        .fact-chip {
          transition: background 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .fact-chip:hover {
          background: hsl(var(--primary)/0.15);
          transform: translateY(-2px);
        }
      `}</style>

      <div className="container mx-auto max-w-5xl">

        {/* Heading */}
        <div ref={headRef} className={`text-center mb-14 reveal-hidden ${headVisible ? "reveal-visible" : ""}`}>
          <h2 className="text-3xl md:text-4xl font-bold">
            About <span className="text-primary">Me</span>
          </h2>
          <span className="section-title-line mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">

          {/* ── Left — avatar + bio ── */}
          <div ref={leftRef} className={`space-y-7 reveal-hidden from-left ${leftVisible ? "reveal-visible" : ""}`}>

            {/* Avatar monogram */}
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                {/* Spinning gradient ring */}
                <div className="avatar-ring absolute -inset-1 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, hsl(var(--primary)), #c4b5fd, hsl(var(--primary)))",
                    borderRadius: "50%",
                  }}
                />
                {/* Inner circle with photo */}
                <div className="relative w-20 h-20 rounded-full bg-card border-2 border-background overflow-hidden z-10">
                  <img
                    src="/profile.jpg"
                    alt="Issac Manova"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="text-left">
                <h3 className="text-xl font-bold">Issac Manova</h3>
                <p className="text-sm text-primary font-medium mt-0.5">
                  Developer · AI &amp; Quantum Learner
                </p>
              </div>
            </div>

            {/* Bio */}
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              I'm a Computer Science student who loves building things that
              sit at the intersection of <span className="text-foreground font-medium">software engineering</span>,{" "}
              <span className="text-foreground font-medium">artificial intelligence</span>, and{" "}
              <span className="text-foreground font-medium">quantum computing</span>. My work focuses
              on turning complex ideas into clean, working products — whether that's an
              AI-powered resume analyser or a Grover's algorithm password searcher.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              I'm constantly exploring new tech, contributing to open source, and
              looking for opportunities to push the boundaries of what software can do.
            </p>

            {/* Quick facts */}
            <div className="flex flex-wrap gap-2">
              {QUICK_FACTS.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="fact-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-primary/8 border border-primary/20 text-foreground/80"
                >
                  <Icon size={12} className="text-primary shrink-0" />
                  {text}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a href="#contact" className="cosmic-button text-sm">
                Get In Touch
              </a>
              <a
                href="/IssacManovaMResume.pdf"
                download="Issac_Manova_Resume.pdf"
                className="px-6 py-2 rounded-full border border-primary text-primary text-sm hover:bg-primary/10 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* ── Right — focus cards ── */}
          <div ref={rightRef} className="grid grid-cols-1 gap-5">
            {cards.map(({ icon: Icon, title, description, gradient, border, glow }, i) => (
              <div
                key={title}
                className={`about-card reveal-hidden from-right ${rightVisible ? "reveal-visible" : ""} rounded-2xl border border-border bg-gradient-to-br ${gradient} p-5 ${border} hover:shadow-lg ${glow}`}
                style={{ transitionDelay: rightVisible ? `${i * 110}ms` : "0ms" }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-card border border-border shrink-0">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-base mb-1">{title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
