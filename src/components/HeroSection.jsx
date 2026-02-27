import { useEffect, useRef, useState } from "react";
import { ArrowDown, Github, Mail, Linkedin, ExternalLink } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

// ── Typewriter hook ────────────────────────────────────────────────────────────
const ROLES = [
  "Full-Stack Developer",
  "AI & ML Engineer",
  "Quantum Computing Explorer",
  "Open Source Enthusiast",
];

function useTypewriter(words, speed = 75, pause = 1600) {
  const [display, setDisplay] = useState("");
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  const t = useRef(null);

  useEffect(() => {
    const w = words[wi];
    const run = () => {
      if (!del) {
        if (ci < w.length) {
          setDisplay(w.slice(0, ci + 1));
          setCi((c) => c + 1);
          t.current = setTimeout(run, speed);
        } else {
          t.current = setTimeout(() => setDel(true), pause);
        }
      } else {
        if (ci > 0) {
          setDisplay(w.slice(0, ci - 1));
          setCi((c) => c - 1);
          t.current = setTimeout(run, speed / 2.2);
        } else {
          setDel(false);
          setWi((i) => (i + 1) % words.length);
          t.current = setTimeout(run, 200);
        }
      }
    };
    t.current = setTimeout(run, 80);
    return () => clearTimeout(t.current);
  }, [ci, del, wi]);

  return display;
}

// ── Floating badge positions ───────────────────────────────────────────────────
const BADGES = [
  { label: "React", color: "#61dafb", top: "16%", left: "5%", delay: "0s" },
  { label: "Python", color: "#4da8da", top: "58%", left: "3%", delay: "0.5s" },
  { label: "Qiskit", color: "#c4b5fd", top: "28%", right: "4%", delay: "1s" },
  { label: "Node.js", color: "#74c99e", top: "68%", right: "5%", delay: "1.5s" },
  { label: "AWS", color: "#ff9900", top: "10%", right: "14%", delay: "0.3s" },
  { label: "FastAPI", color: "#009688", top: "82%", left: "12%", delay: "0.8s" },
];

const STATS = [
  { num: "3+", label: "Projects" },
  { num: "6+", label: "Certs" },
  { num: "4+", label: "Awards" },
  { num: "7.97", label: "CGPA" },
];

export const HeroSection = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const role = useTypewriter(ROLES);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden"
    >
      {/* ── inline keyframes (own scope, no conflicts) ── */}
      <style>{`
        @keyframes tw-cursor {
          0%,100%{opacity:1} 50%{opacity:0}
        }
        @keyframes badge-drift {
          0%,100%{transform:translateY(0) rotate(-1.5deg)}
          50%    {transform:translateY(-11px) rotate(1.5deg)}
        }
        @keyframes stat-in {
          from{opacity:0;transform:translateY(18px) scale(0.9)}
          to  {opacity:1;transform:none}
        }

        .tw-cursor {
          display:inline-block;
          width:3px; height:1em;
          background:hsl(var(--primary));
          border-radius:2px;
          vertical-align:middle;
          margin-left:3px;
          animation:tw-cursor 0.85s ease-in-out infinite;
        }
        .badge-pill {
          animation: badge-drift var(--dur) ease-in-out infinite;
          animation-delay: var(--del);
        }
        .stat-chip {
          animation: stat-in 0.6s cubic-bezier(0.16,1,0.3,1) both;
        }
        .stat-chip:hover {
          transform: translateY(-4px) scale(1.06);
          box-shadow: 0 8px 24px hsl(var(--primary)/0.22);
          border-color: hsl(var(--primary)/0.6);
        }
        .hero-cta-glow {
          transition: all 0.3s ease;
        }
        .hero-cta-glow:hover {
          box-shadow: 0 0 28px hsl(var(--primary)/0.55);
          transform: translateY(-2px) scale(1.05);
        }
        .hero-cta-glow:active { transform: scale(0.97); }
        .outline-cta {
          transition: all 0.3s ease;
        }
        .outline-cta:hover {
          background: hsl(var(--primary)/0.1);
          border-color: hsl(var(--primary)/0.7);
          transform: translateY(-2px) scale(1.05);
        }
        .outline-cta:active { transform: scale(0.97); }
        .available-dot { animation: pulse-subtle 2s ease-in-out infinite; }
        @keyframes scroll-mouse {
          0%,100%{transform:translateY(0)} 50%{transform:translateY(5px)}
        }
        .scroll-mouse-ball { animation: scroll-mouse 1.6s ease-in-out infinite; }
      `}</style>

      {/* ── Extra ambient orbs (complement StarBackground) ── */}
      <div
        className="absolute -top-24 -left-32 w-[480px] h-[480px] rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 -right-24 w-[380px] h-[380px] rounded-full pointer-events-none opacity-15"
        style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
      />

      {/* ── Floating tech badges (desktop only) ── */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {BADGES.map((b) => (
          <span
            key={b.label}
            className="badge-pill absolute text-xs font-semibold px-3.5 py-1.5 rounded-full border backdrop-blur-sm select-none"
            style={{
              top: b.top, left: b.left, right: b.right,
              "--dur": "4s",
              "--del": b.delay,
              color: b.color,
              borderColor: `${b.color}55`,
              background: `${b.color}14`,
              boxShadow: `0 0 14px ${b.color}25`,
              letterSpacing: "0.03em",
            }}
          >
            {b.label}
          </span>
        ))}
      </div>

      {/* ── Main content ── */}
      <div ref={ref} className="relative z-10 container max-w-4xl mx-auto text-center">



        {/* Name — huge shimmer */}
        <div className={`reveal-hidden ${isVisible ? "reveal-visible" : ""} delay-200`}>
          <p className="text-lg md:text-xl text-muted-foreground font-medium mb-1 tracking-wide">
            Hey there, I&apos;m
          </p>
          <h1 className="text-primary text-glow font-black tracking-tight leading-none text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-2">
            Issac Manova
          </h1>
        </div>

        {/* Typewriter role */}
        <div className={`flex items-center justify-center gap-0 mt-4 mb-5 h-10 reveal-hidden ${isVisible ? "reveal-visible" : ""} delay-300`}>
          <span className="text-xl md:text-2xl font-semibold text-foreground/75">
            {role}
          </span>
          <span className="tw-cursor" />
        </div>

        {/* Description */}
        <p className={`text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed reveal-hidden ${isVisible ? "reveal-visible" : ""} delay-400`}>
          I design and build{" "}
          <span className="text-primary font-medium">intelligent web applications</span>{" "}
          powered by modern tech, AI&nbsp;&amp;&nbsp;Quantum Computing — solutions that blend{" "}
          <span className="text-primary font-medium">performance, beauty, and innovation</span>.
        </p>

        {/* CTA buttons */}
        <div className={`mt-8 flex flex-col sm:flex-row gap-4 justify-center reveal-hidden ${isVisible ? "reveal-visible" : ""} delay-500`}>
          <a
            href="#projects"
            className="hero-cta-glow cosmic-button inline-flex items-center justify-center gap-2 text-sm font-semibold"
          >
            View My Work
            <ExternalLink size={14} />
          </a>
          <a
            href="#contact"
            className="outline-cta inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full border border-primary/50 text-primary text-sm font-semibold"
          >
            Let&apos;s Talk
            <Mail size={14} />
          </a>
        </div>

        {/* Stats */}
        <div className={`mt-10 flex flex-wrap justify-center gap-4 reveal-hidden ${isVisible ? "reveal-visible" : ""} delay-600`}>
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="stat-chip border border-border bg-card/70 backdrop-blur-sm rounded-2xl px-6 py-3 text-center transition-all duration-300"
              style={{ animationDelay: `${0.7 + i * 0.1}s` }}
            >
              <div className="text-2xl font-black text-primary leading-none">{s.num}</div>
              <div className="text-[11px] text-muted-foreground mt-1 font-medium uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Social icons */}
        <div className={`mt-8 flex justify-center gap-4 reveal-hidden ${isVisible ? "reveal-visible" : ""} delay-700`}>
          {[
            { icon: Github, href: "https://github.com/IssacManova", label: "GitHub" },
            { icon: Mail, href: "mailto:issacmanova@gmail.com", label: "Email" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/issac-manova-m/", label: "LinkedIn" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="social-icon w-10 h-10 rounded-full border border-border bg-card/70 flex items-center justify-center text-muted-foreground backdrop-blur-sm"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div >

      {/* ── Scroll indicator ── */}
      < div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity" >
        <span className="text-[10px] tracking-[0.25em] text-muted-foreground uppercase">Scroll</span>
        <div className="w-5 h-9 rounded-full border-2 border-primary/40 flex items-start justify-center pt-1.5">
          <div className="scroll-mouse-ball w-1 h-2.5 rounded-full bg-primary/80" />
        </div>
      </div >
    </section >
  );
};