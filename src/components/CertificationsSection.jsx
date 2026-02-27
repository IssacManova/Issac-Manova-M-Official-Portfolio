import { ExternalLink, ShieldCheck } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const certifications = [
    {
        title: "AWS Certified Cloud Practitioner",
        issuer: "Amazon Web Services",
        date: "Jan 2024",
        credentialUrl: "#",
        logo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
        tags: ["Cloud", "AWS", "DevOps"],
        color: "border-orange-400/40",
        glow: "from-orange-500/15 to-amber-500/5",
    },
    {
        title: "Machine Learning Specialization",
        issuer: "Coursera · DeepLearning.AI",
        date: "Sep 2023",
        credentialUrl: "#",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Coursera_Logo_2020.svg/320px-Coursera_Logo_2020.svg.png",
        tags: ["ML", "Python", "TensorFlow"],
        color: "border-blue-400/40",
        glow: "from-blue-500/15 to-cyan-500/5",
    },
    {
        title: "React – The Complete Guide",
        issuer: "Udemy · Maximilian Schwarzmüller",
        date: "Jun 2023",
        credentialUrl: "#",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
        tags: ["React", "Hooks", "Redux"],
        color: "border-cyan-400/40",
        glow: "from-cyan-500/15 to-blue-500/5",
    },
    {
        title: "Introduction to Quantum Computing",
        issuer: "IBM Quantum Learning",
        date: "Mar 2024",
        credentialUrl: "#",
        logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
        tags: ["Qiskit", "Quantum", "Python"],
        color: "border-purple-400/40",
        glow: "from-purple-500/15 to-primary/5",
    },
    {
        title: "Meta Front-End Developer",
        issuer: "Coursera · Meta",
        date: "Nov 2023",
        credentialUrl: "#",
        logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
        tags: ["HTML", "CSS", "React"],
        color: "border-indigo-400/40",
        glow: "from-indigo-500/15 to-purple-500/5",
    },
    {
        title: "Docker & Kubernetes Essentials",
        issuer: "LinkedIn Learning",
        date: "Aug 2023",
        credentialUrl: "#",
        logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg",
        tags: ["Docker", "K8s", "DevOps"],
        color: "border-sky-400/40",
        glow: "from-sky-500/15 to-blue-500/5",
    },
];

export const CertificationsSection = () => {
    const { ref: headRef, isVisible: headVisible } = useScrollReveal();
    const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({ threshold: 0.05 });

    return (
        <section id="certifications" className="py-24 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">

                {/* Heading */}
                <div
                    ref={headRef}
                    className={`text-center mb-12 reveal-hidden ${headVisible ? "reveal-visible" : ""}`}
                >
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Licenses &amp; <span className="text-primary">Certifications</span>
                    </h2>
                    <span className="section-title-line mt-4" />
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Industry-recognised credentials that validate my skills across
                        cloud, AI, web development, and quantum computing.
                    </p>
                </div>

                {/* Grid */}
                <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certifications.map((cert, i) => (
                        <div
                            key={cert.title}
                            className={`group relative bg-card rounded-xl border ${cert.color} bg-gradient-to-br ${cert.glow} p-5 card-hover overflow-hidden reveal-hidden pop ${gridVisible ? "reveal-visible" : ""
                                }`}
                            style={{ transitionDelay: gridVisible ? `${i * 80}ms` : "0ms" }}
                        >
                            {/* Verified badge */}
                            <div className="absolute top-3 right-3">
                                <ShieldCheck className="h-4 w-4 text-primary opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            {/* Logo + meta */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-lg bg-background/70 border border-border flex items-center justify-center p-1.5 shrink-0 transition-transform duration-300 group-hover:scale-110">
                                    <img
                                        src={cert.logo}
                                        alt={cert.issuer}
                                        className="w-full h-full object-contain"
                                        onError={(e) => { e.target.style.display = "none"; }}
                                    />
                                </div>
                                <div className="text-left min-w-0">
                                    <p className="text-xs text-muted-foreground truncate">{cert.issuer}</p>
                                    <p className="text-xs text-primary font-medium">{cert.date}</p>
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="font-semibold text-sm text-left mb-3 leading-snug group-hover:text-primary transition-colors duration-300">
                                {cert.title}
                            </h3>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {cert.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs px-2 py-0.5 rounded-full border border-border bg-background/50 text-muted-foreground"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* View credential link */}
                            <a
                                href={cert.credentialUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs text-primary hover:underline transition-all duration-200 font-medium"
                            >
                                View Credential <ExternalLink size={11} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
