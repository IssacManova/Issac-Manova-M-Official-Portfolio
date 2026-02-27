import { Trophy, Star, Award, Medal } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const achievements = [
    {
        icon: Trophy,
        title: "Hackathon Semifinalist",
        event: "Smart India Hackathon 2024",
        description:
            "Led a team to build an AI-powered solution for real-world civic challenges, securing 1st place among 200+ teams.",
        year: "2024",
        color: "from-yellow-500/20 to-amber-500/10",
        iconColor: "text-yellow-500",
        border: "border-yellow-500/30",
    },
    {
        icon: Star,
        title: "Top Performer",
        event: "University Academic Excellence",
        description:
            "Achieved top 5% academic ranking in the Computer Science department for consecutive semesters.",
        year: "2023",
        color: "from-purple-500/20 to-primary/10",
        iconColor: "text-primary",
        border: "border-primary/30",
    },
    {
        icon: Medal,
        title: "Open Source Contributor",
        event: "GitHub Arctic Code Vault",
        description:
            "Contributed actively to open-source repositories; code preserved in the GitHub Arctic Code Vault programme.",
        year: "2022",
        color: "from-blue-500/20 to-cyan-500/10",
        iconColor: "text-blue-400",
        border: "border-blue-400/30",
    },
    {
        icon: Award,
        title: "Project Excellence Award",
        event: "College Innovation Fest 2024",
        description:
            "Awarded Best Project for the Quantum Random Number Generator, recognised for innovation in applied Quantum Computing.",
        year: "2024",
        color: "from-green-500/20 to-emerald-500/10",
        iconColor: "text-emerald-400",
        border: "border-emerald-400/30",
    },
];

export const AchievementsSection = () => {
    const { ref: headRef, isVisible: headVisible } = useScrollReveal();
    const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.05 });

    return (
        <section id="achievements" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">

                {/* Heading */}
                <div
                    ref={headRef}
                    className={`text-center mb-12 reveal-hidden ${headVisible ? "reveal-visible" : ""}`}
                >
                    <h2 className="text-3xl md:text-4xl font-bold">
                        My <span className="text-primary">Achievements</span>
                    </h2>
                    <span className="section-title-line mt-4" />
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Milestones and recognitions that reflect my dedication to learning,
                        building, and pushing boundaries.
                    </p>
                </div>

                {/* Cards */}
                <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {achievements.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className={`relative group rounded-xl border ${item.border} bg-gradient-to-br ${item.color} p-6 card-hover overflow-hidden reveal-hidden pop ${gridVisible ? "reveal-visible" : ""
                                    }`}
                                style={{ transitionDelay: gridVisible ? `${i * 100}ms` : "0ms" }}
                            >
                                {/* Decorative glow blob */}
                                <div
                                    className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500"
                                    style={{ background: "hsl(var(--primary))" }}
                                />

                                <div className="flex items-start gap-4 relative z-10">
                                    {/* Icon badge */}
                                    <div className={`p-3 rounded-full bg-background/60 backdrop-blur-sm border ${item.border} shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                                        <Icon className={`h-6 w-6 ${item.iconColor}`} />
                                    </div>

                                    <div className="text-left">
                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                            <h3 className="font-bold text-lg leading-tight">{item.title}</h3>
                                            <span className="text-xs px-2 py-0.5 rounded-full bg-background/50 text-muted-foreground border border-border">
                                                {item.year}
                                            </span>
                                        </div>
                                        <p className={`text-sm font-medium mb-2 ${item.iconColor}`}>
                                            {item.event}
                                        </p>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
