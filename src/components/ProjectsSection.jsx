import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const projects = [
  {
    id: 1,
    title: "ATS Resume Analysis App",
    description:
      "AI-powered resume analysis app that provides insights and optimization suggestions to improve ATS compatibility.",
    image: "/projects/project1.png",
    tags: ["React", "TailwindCSS", "AIML"],
    demoUrl: "https://immatsresumeanalyzer.netlify.app/",
    githubUrl: "https://github.com/IssacManova/ATS-Resume-Analyzer",
  },
  {
    id: 2,
    title: "Quantum Random Number Generator",
    description:
      "A web app that generates true random numbers using quantum phenomena, ensuring high security and unpredictability.",
    image: "/projects/project2.png",
    tags: ["Python", "Qiskit", "React.js"],
    demoUrl: "https://qrngen.netlify.app/",
    githubUrl: "https://github.com/IssacManova/Quantum-Random-Number-Generator",
  },
  {
    id: 3,
    title: "Grover's Password Searcher",
    description:
      "A web app that uses Grover's algorithm to search for a password in a list of passwords.",
    image: "/projects/project3.png",
    tags: ["React", "Qiskit", "Python"],
    demoUrl: "https://groversearcher.netlify.app/",
    githubUrl: "https://github.com/IssacManova/Quantum-Grover-Password-Searcher",
  },
];

export const ProjectsSection = () => {
  const { ref: headRef, isVisible: headVisible } = useScrollReveal();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.05 });
  const { ref: btnRef, isVisible: btnVisible } = useScrollReveal();

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">

        {/* Heading */}
        <div
          ref={headRef}
          className={`text-center mb-12 reveal-hidden ${headVisible ? "reveal-visible" : ""}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <span className="section-title-line mt-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent projects. Each project was carefully
            crafted with attention to detail, performance, and user experience.
          </p>
        </div>

        {/* Cards grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={project.id}
              className={`group bg-card rounded-xl overflow-hidden shadow-xs card-hover reveal-hidden pop ${gridVisible ? "reveal-visible" : ""
                }`}
              style={{ transitionDelay: gridVisible ? `${key * 120}ms` : "0ms" }}
            >
              {/* Image with overlay */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover overlay with links */}
                <div className="absolute inset-0 bg-primary/80 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors duration-200"
                    title="Live Demo"
                  >
                    <ExternalLink size={20} className="text-white" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors duration-200"
                    title="GitHub"
                  >
                    <Github size={20} className="text-white" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground transition-all duration-200 hover:border-primary hover:text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          ref={btnRef}
          className={`text-center mt-12 reveal-hidden ${btnVisible ? "reveal-visible" : ""} delay-200`}
        >
          <a
            className="cosmic-button inline-flex items-center gap-2"
            target="_blank"
            rel="noreferrer"
            href="https://github.com/IssacManova"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
