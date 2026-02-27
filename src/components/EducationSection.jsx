import { useScrollReveal } from "../hooks/useScrollReveal";

const education = [
    {
        degree: "BE – Computer Science and Engineering",
        institution: "Sri Krishna College of Technology, Coimbatore",
        period: "2023 – 2027",
        grade: "CGPA: 7.97",
        description:
            "Specializing in full-stack development, Artificial Intelligence, and Quantum Computing. Actively involved in building real-world projects, participating in hackathons, and continuously enhancing my technical expertise.",
        icon: "",
        color: "from-violet-500/20 to-indigo-500/10",
        borderColor: "border-violet-500/40",
        dotColor: "bg-violet-500",
    },
    {
        degree: "Higher Secondary Education (Class XII)",
        institution: "Christ The King Boys Matric Higher Secondary School, Kumbakonam",
        period: "2022 – 2023",
        grade: "Percentage: 93%",
        description:
            "Completed with distinction in, Chemistry, Mathematics and Computer Science.",
        icon: "🏫",
        color: "from-sky-500/20 to-blue-500/10",
        borderColor: "border-sky-500/40",
        dotColor: "bg-sky-500",
    },
];

// Sub-component so hooks can be called at the top level
function EduCard({ edu, index }) {
    const { ref, isVisible } = useScrollReveal({ threshold: 0.15 });
    const isEven = index % 2 === 0;

    return (
        <div
            ref={ref}
            className={`relative flex items-start gap-6 md:gap-0 ${isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
        >
            {/* Timeline dot */}
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10 mt-6">
                <div className={`w-4 h-4 rounded-full border-2 border-white ${edu.dotColor} edu-dot`} />
            </div>

            {/* Spacer for opposite side on desktop */}
            <div className="hidden md:block md:w-1/2" />

            {/* Card */}
            <div
                className={`edu-card ml-14 md:ml-0 md:w-1/2 ${isEven ? "md:pr-10 md:pl-0" : "md:pl-10 md:pr-0"
                    } ${isVisible ? "animate-in" : ""}`}
                style={{ animationDelay: isVisible ? `${index * 150}ms` : "0ms" }}
            >
                <div
                    className={`rounded-2xl border ${edu.borderColor} bg-gradient-to-br ${edu.color} bg-card/80 backdrop-blur-sm p-6 shadow-sm`}
                >
                    {/* Header */}
                    <div className="flex items-start gap-3 mb-3">
                        <span className="text-3xl">{edu.icon}</span>
                        <div>
                            <h3 className="font-bold text-base md:text-lg leading-tight">
                                {edu.degree}
                            </h3>
                            <p className="text-primary font-medium text-sm mt-0.5">
                                {edu.institution}
                            </p>
                        </div>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-2 mb-3">
                        <span className="text-xs bg-secondary/70 text-foreground/80 px-3 py-1 rounded-full font-mono">
                            📅 {edu.period}
                        </span>
                        <span className="text-xs bg-primary/15 text-primary px-3 py-1 rounded-full font-semibold">
                            ⭐ {edu.grade}
                        </span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        {edu.description}
                    </p>
                </div>
            </div>
        </div>
    );
}

export const EducationSection = () => {
    const { ref: headRef, isVisible: headVisible } = useScrollReveal();

    return (
        <section id="education" className="py-24 px-4 relative">
            <style>{`
        @keyframes timelineDrop {
          from { height: 0; opacity: 0; }
          to   { height: 100%; opacity: 1; }
        }
        @keyframes dotPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(139,92,246,0.5); }
          50%       { box-shadow: 0 0 0 8px rgba(139,92,246,0); }
        }
        .edu-line {
          animation: timelineDrop 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
        }
        .edu-dot { animation: dotPulse 2.5s ease-in-out infinite; }

        @keyframes eduCardIn {
          0%   { opacity: 0; transform: translateX(-50px) scale(0.95); }
          100% { opacity: 1; transform: translateX(0) scale(1); }
        }
        .edu-card {
          opacity: 0;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .edu-card.animate-in {
          animation: eduCardIn 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .edu-card:hover {
          transform: translateY(-5px) !important;
          box-shadow: 0 16px 48px -8px hsl(var(--primary) / 0.25);
        }
      `}</style>

            <div className="container mx-auto max-w-4xl">

                {/* Heading */}
                <div
                    ref={headRef}
                    className={`text-center mb-16 reveal-hidden ${headVisible ? "reveal-visible" : ""}`}
                >
                    <h2 className="text-3xl md:text-4xl font-bold">
                        My <span className="text-primary">Education</span>
                    </h2>
                    <span className="section-title-line mt-4" />
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border overflow-hidden -translate-x-1/2">
                        <div className="edu-line w-full bg-gradient-to-b from-primary via-primary/60 to-transparent" />
                    </div>

                    <div className="space-y-12">
                        {education.map((edu, index) => (
                            <EduCard key={index} edu={edu} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
