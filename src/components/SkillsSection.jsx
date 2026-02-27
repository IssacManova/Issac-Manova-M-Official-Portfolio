import { useState } from "react";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "../hooks/useScrollReveal";

const skills = [
  // Frontend
  { name: "HTML", icon: "html", level: 85, category: "frontend" },
  { name: "CSS", icon: "css", level: 85, category: "frontend" },
  { name: "JavaScript", icon: "js", level: 80, category: "frontend" },
  { name: "React", icon: "react", level: 85, category: "frontend" },
  { name: "TypeScript", icon: "ts", level: 75, category: "frontend" },
  { name: "Tailwind CSS", icon: "tailwind", level: 80, category: "frontend" },
  { name: "Next.js", icon: "nextjs", level: 80, category: "frontend" },

  // Backend
  { name: "Node.js", icon: "nodejs", level: 80, category: "backend" },
  { name: "FastAPI", icon: "fastapi", level: 80, category: "backend" },
  { name: "Postman", icon: "postman", level: 80, category: "backend" },
  { name: "MongoDB", icon: "mongodb", level: 60, category: "backend" },
  { name: "MySQL", icon: "mysql", level: 90, category: "backend" },
  { name: "PostgreSQL", icon: "postgresql", level: 65, category: "backend" },
  { name: "PyTorch", icon: "pytorch", level: 70, category: "backend" },

  // Tools
  { name: "Git", icon: "git", level: 90, category: "tools" },
  { name: "GitHub", icon: "github", level: 90, category: "tools" },
  { name: "AWS", icon: "aws", level: 90, category: "tools" },
  { name: "Docker", icon: "docker", level: 70, category: "tools" },
  { name: "Figma", icon: "figma", level: 85, category: "tools" },
  { name: "VS Code", icon: "vscode", level: 95, category: "tools" },
];

const categories = ["all", "frontend", "backend", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { ref: headRef, isVisible: headVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.05 });

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <style>{`
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50%       { transform: translateY(-6px) rotate(2deg); }
        }
        @keyframes skillPop {
          0%   { opacity: 0; transform: scale(0.7) translateY(24px); }
          70%  { transform: scale(1.06) translateY(-4px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .skill-logo-card {
          animation: none;
          opacity: 0;
          transform: scale(0.7) translateY(24px);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .skill-logo-card.animate-in {
          animation: skillPop 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;
          opacity: 1;
        }
        .skill-logo-card:hover {
          box-shadow: 0 0 24px 4px hsl(var(--primary) / 0.35);
          border-color: hsl(var(--primary) / 0.6);
        }
        .skill-logo-card:hover .skill-icon-img {
          animation: logoFloat 1.2s ease-in-out infinite;
        }
        .skill-tooltip {
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.25s ease, transform 0.25s ease;
          pointer-events: none;
        }
        .skill-logo-card:hover .skill-tooltip {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <div className="container mx-auto max-w-5xl">

        {/* Heading */}
        <div
          ref={headRef}
          className={`text-center mb-12 reveal-hidden ${headVisible ? "reveal-visible" : ""}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-primary">Skills</span>
          </h2>
          <span className="section-title-line mt-4" />
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-all duration-300 capitalize font-medium",
                activeCategory === category
                  ? "bg-primary text-primary-foreground scale-105 shadow-md shadow-primary/30"
                  : "bg-secondary/70 text-foreground hover:bg-secondary hover:scale-105"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills grid — logo cards */}
        <div
          ref={gridRef}
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-5"
        >
          {filteredSkills.map((skill, key) => (
            <div
              key={`${skill.name}-${activeCategory}`}
              className={cn(
                "skill-logo-card relative flex flex-col items-center justify-center gap-3",
                "bg-card border border-border rounded-2xl p-4 cursor-default",
                gridVisible ? "animate-in" : ""
              )}
              style={{
                animationDelay: gridVisible ? `${key * 55}ms` : "0ms",
              }}
            >
              {/* Logo */}
              <img
                src={`https://skillicons.dev/icons?i=${skill.icon}&theme=dark`}
                alt={skill.name}
                className="skill-icon-img w-12 h-12 object-contain"
                loading="lazy"
              />

              {/* Name */}
              <span className="text-xs font-medium text-foreground/80 text-center leading-tight">
                {skill.name}
              </span>

              {/* Tooltip: proficiency */}
              <span className="skill-tooltip absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap shadow-lg">
                {skill.level}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
