import { useState, useRef, useEffect } from "react";
import { X, Send, User, Minimize2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Knowledge Base ────────────────────────────────────────────────────────────
const KB = {
    name: "Issac Manova",
    role: "Computer Science Engineering student and full-stack developer",
    tagline: "Developer | AI & Quantum Learner",
    about:
        "Issac is a Computer Science student passionate about building intelligent and scalable software solutions. He works with Python, Java, and modern web technologies, and is currently exploring AI and Quantum Computing to create next-generation applications.",
    location: "Coimbatore, Tamil Nadu, India",
    github: "https://github.com/IssacManova",
    email: "issacmanova@gmail.com",

    education: [
        {
            degree: "BE – Computer Science and Engineering",
            institution: "Sri Krishna College of Technology, Coimbatore",
            period: "2023 – 2027",
            grade: "CGPA: 7.97",
        },
        {
            degree: "Higher Secondary Education (Class XII)",
            institution: "Christ The King Boys Matric Higher Secondary School, Kumbakonam",
            period: "2022 – 2023",
            grade: "Percentage: 93%",
        },
    ],

    skills: {
        frontend: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Next.js"],
        backend: ["Node.js", "FastAPI", "REST APIs", "MongoDB", "MySQL", "PostgreSQL", "PyTorch / Machine Learning"],
        tools: ["Git", "GitHub", "AWS", "Docker", "Figma", "VS Code"],
    },

    projects: [
        {
            title: "ATS Resume Analysis App",
            description: "AI-powered resume analysis that provides insights and optimization suggestions to improve ATS compatibility.",
            tags: ["React", "TailwindCSS", "AI/ML"],
            demo: "https://immatsresumeanalyzer.netlify.app/",
            github: "https://github.com/IssacManova/ATS-Resume-Analyzer",
        },
        {
            title: "Quantum Random Number Generator",
            description: "Generates true random numbers using quantum phenomena, ensuring high security and unpredictability.",
            tags: ["Python", "Qiskit", "React.js"],
            demo: "https://qrngen.netlify.app/",
            github: "https://github.com/IssacManova/Quantum-Random-Number-Generator",
        },
        {
            title: "Grover's Password Searcher",
            description: "Uses Grover's quantum algorithm to search for a password in a list of passwords.",
            tags: ["React", "Qiskit", "Python"],
            demo: "https://groversearcher.netlify.app/",
            github: "https://github.com/IssacManova/Grover-Password-Searcher",
        },
    ],

    achievements: [
        "Hackathon Semifinalist – Smart India Hackathon 2024: Led a team to build an AI-powered solution, securing 1st place among 200+ teams.",
        "Top Performer – Top 5% academic ranking in the CS department for consecutive semesters (2023).",
        "Open Source Contributor – GitHub Arctic Code Vault contributor (2022).",
        "Project Excellence Award – Best Project for the Quantum Random Number Generator at College Innovation Fest 2024.",
    ],

    certifications: [
        "AWS Certified Cloud Practitioner (Amazon Web Services, Jan 2024)",
        "Machine Learning Specialization (Coursera · DeepLearning.AI, Sep 2023)",
        "React – The Complete Guide (Udemy, Jun 2023)",
        "Introduction to Quantum Computing (IBM Quantum Learning, Mar 2024)",
        "Meta Front-End Developer (Coursera · Meta, Nov 2023)",
        "Docker & Kubernetes Essentials (LinkedIn Learning, Aug 2023)",
    ],
};

// ─── Intent matching ────────────────────────────────────────────────────────────
function getResponse(input) {
    const q = input.toLowerCase().trim();

    // Greetings
    if (/^(hi|hello|hey|howdy|sup|what'?s up|greetings|yo)\b/.test(q))
        return `Hey there! 👋 I'm Issac's portfolio assistant. Ask me anything about his skills, projects, education, certifications, or achievements!`;

    // Who are you / about bot
    if (/who are you|what are you|your name|are you (a bot|an ai|chatbot)/.test(q))
        return `I'm Issac's personal portfolio assistant 🤖 — a smart chatbot built right into his portfolio. I can answer questions about Issac's work, skills, education, projects, and more!`;

    // About Issac
    if (/who is issac|about (him|issac|yourself)|tell me about|describe yourself|introduce/.test(q))
        return `**${KB.name}** is a ${KB.role}. He's passionate about building intelligent and scalable software.\n\n${KB.about}\n\nHe's currently pursuing his BE in CSE at Sri Krishna College of Technology, Coimbatore (Batch 2023–2027).`;

    // Location
    if (/where (is|are|does)|location|based|city|country|live/.test(q))
        return `Issac is based in **${KB.location}** 📍`;

    // Contact
    if (/contact|email|reach|hire|connect|touch|linkedin/.test(q))
        return `You can reach Issac at:\n📧 **${KB.email}**\n🐙 GitHub: [IssacManova](${KB.github})\n\nOr scroll down to the **Contact** section on this portfolio to send him a direct message!`;

    // Resume / CV
    if (/resume|cv|download/.test(q))
        return `You can download Issac's resume from the **About** section of this portfolio. There's a "Download CV" button that gets you the latest version! 📄`;

    // Skills – general
    if (/skill|tech|technology|technolog|stack|language|know|proficient|expertise/.test(q) && !/project/.test(q))
        return `Issac's technical skills span three areas:\n\n🎨 **Frontend:** ${KB.skills.frontend.join(", ")}\n\n⚙️ **Backend & ML:** ${KB.skills.backend.join(", ")}\n\n🛠️ **Tools:** ${KB.skills.tools.join(", ")}`;

    // Frontend skills
    if (/frontend|front.end|react|javascript|typescript|tailwind|next\.?js|html|css/.test(q) && /skill|know|build|use/.test(q))
        return `For frontend, Issac uses: **${KB.skills.frontend.join(", ")}**. He's especially strong in React and Tailwind CSS.`;

    // Backend skills
    if (/backend|back.end|server|api|database|db|node|fastapi|mongo|mysql|postgres|sql/.test(q))
        return `On the backend side, Issac works with: **${KB.skills.backend.join(", ")}**.`;

    // ML / AI
    if (/machine.?learn|artificial.?intel|ai|ml|pytorch|tensorflow|deep.?learn/.test(q))
        return `Issac is exploring **AI & Machine Learning** 🤖 — he's worked with PyTorch and ML concepts, and has completed the Machine Learning Specialization by DeepLearning.AI on Coursera.`;

    // Quantum computing
    if (/quantum|qiskit|qubit|grover|qrng/.test(q))
        return `Issac has a strong interest in **Quantum Computing** ⚛️. He's built:\n• A **Quantum Random Number Generator** using Qiskit\n• A **Grover's Password Searcher** using Grover's quantum algorithm\n\nHe's also certified in Introduction to Quantum Computing from **IBM Quantum Learning**.`;

    // Projects – all
    if (/project|built|made|created|work|portfolio/.test(q) && !/this portfolio|your name/.test(q)) {
        const list = KB.projects.map(
            (p, i) => `**${i + 1}. ${p.title}**\n${p.description}\nTags: ${p.tags.join(", ")}\n🔗 [Demo](${p.demo}) · [GitHub](${p.github})`
        ).join("\n\n");
        return `Here are Issac's featured projects:\n\n${list}`;
    }

    // Specific projects
    if (/ats|resume.?analyz/.test(q))
        return `**ATS Resume Analysis App** 📄\n${KB.projects[0].description}\nBuilt with: ${KB.projects[0].tags.join(", ")}\n🔗 [Live Demo](${KB.projects[0].demo}) · [GitHub](${KB.projects[0].github})`;

    if (/quantum.?random|qrng/.test(q))
        return `**Quantum Random Number Generator** ⚛️\n${KB.projects[1].description}\nBuilt with: ${KB.projects[1].tags.join(", ")}\n🔗 [Live Demo](${KB.projects[1].demo}) · [GitHub](${KB.projects[1].github})`;

    if (/grover|password.?search/.test(q))
        return `**Grover's Password Searcher** 🔐\n${KB.projects[2].description}\nBuilt with: ${KB.projects[2].tags.join(", ")}\n🔗 [Live Demo](${KB.projects[2].demo}) · [GitHub](${KB.projects[2].github})`;

    // Education
    if (/educat|study|college|school|degree|university|cgpa|gpa|percent|academic|batch|year/.test(q)) {
        const e = KB.education;
        return `Issac's educational background:\n\n🎓 **${e[0].degree}**\n${e[0].institution}\n${e[0].period} · ${e[0].grade}\n\n🏫 **${e[1].degree}**\n${e[1].institution}\n${e[1].period} · ${e[1].grade}`;
    }

    // Achievements
    if (/achiev|award|hackathon|winner|recognition|accomplish|honor|prize/.test(q)) {
        const list = KB.achievements.map((a, i) => `${i + 1}. ${a}`).join("\n");
        return `Issac's key achievements:\n\n${list}`;
    }

    // Certifications
    if (/certif|licens|credential|course|udemy|coursera|aws|ibm|meta/.test(q)) {
        const list = KB.certifications.map((c, i) => `${i + 1}. ${c}`).join("\n");
        return `Issac's certifications:\n\n${list}`;
    }

    // GitHub
    if (/github|repo|open.?source|code/.test(q))
        return `Issac's GitHub: **[IssacManova](${KB.github})** 🐙\n\nHe actively builds and shares open-source projects there — including his Quantum Computing projects and the ATS Resume Analyzer!`;

    // Available for hire
    if (/hire|available|freelanc|job|opportunit|internship|work with/.test(q))
        return `Issac is open to **internships, collaborations, and exciting opportunities** in full-stack development, AI/ML, and quantum computing. Reach out at **${KB.email}** or via the Contact section! 🚀`;

    // Thanks
    if (/thank|thanks|cheers|appreciate/.test(q))
        return `You're welcome! 😊 Feel free to ask anything else about Issac's portfolio!`;

    // Help
    if (/help|what can|what do|option|guide/.test(q))
        return `Here are things you can ask me:\n\n• **About Issac** – background, location, bio\n• **Skills** – frontend, backend, tools, AI, quantum\n• **Projects** – ATS analyzer, QRNG, Grover's searcher\n• **Education** – college, grades, batch\n• **Achievements** – hackathons, awards\n• **Certifications** – AWS, ML, React, Quantum\n• **Contact** – how to reach Issac`;

    // Default
    return `Hmm, I'm not sure about that one 🤔 Try asking about Issac's **skills**, **projects**, **education**, **achievements**, or **certifications**. Type "help" to see all options!`;
}

// ─── Simple markdown renderer ──────────────────────────────────────────────────
function renderMarkdown(text) {
    return text
        .split("\n")
        .map((line, i) => {
            // Bold
            line = line.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
            // Links
            line = line.replace(/\[(.+?)\]\((https?:\/\/[^\)]+)\)/g,
                '<a href="$2" target="_blank" rel="noreferrer" class="text-primary underline hover:opacity-80">$1</a>');
            return `<span key="${i}">${line}</span>`;
        })
        .join("<br/>");
}

// ─── Custom AI Logo SVG ────────────────────────────────────────────────────────
function AILogo({ size = 20 }) {
    const s = size;
    return (
        <svg width={s} height={s} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
                <linearGradient id="aiHead" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#6d28d9" />
                </linearGradient>
                <linearGradient id="aiVisor" x1="0" y1="0" x2="40" y2="12" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.6" />
                </linearGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="1.2" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
            </defs>
            {/* Antennae */}
            <line x1="20" y1="3" x2="20" y2="8" stroke="#a78bfa" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="20" cy="2.5" r="1.5" fill="#c4b5fd" filter="url(#glow)" />
            <line x1="14" y1="5" x2="16" y2="8" stroke="#a78bfa" strokeWidth="1" strokeLinecap="round" />
            <circle cx="13.5" cy="4.5" r="1" fill="#7c3aed" />
            <line x1="26" y1="5" x2="24" y2="8" stroke="#a78bfa" strokeWidth="1" strokeLinecap="round" />
            <circle cx="26.5" cy="4.5" r="1" fill="#7c3aed" />
            {/* Head body */}
            <rect x="7" y="8" width="26" height="22" rx="5" fill="url(#aiHead)" />
            {/* Visor band */}
            <rect x="7" y="13" width="26" height="8" rx="2" fill="url(#aiVisor)" opacity="0.85" />
            {/* Eyes */}
            <circle cx="15" cy="17" r="2.5" fill="#e2d9f3" filter="url(#glow)" />
            <circle cx="15" cy="17" r="1.2" fill="#4c1d95" />
            <circle cx="25" cy="17" r="2.5" fill="#e2d9f3" filter="url(#glow)" />
            <circle cx="25" cy="17" r="1.2" fill="#4c1d95" />
            {/* Eye glints */}
            <circle cx="16" cy="16" r="0.6" fill="white" opacity="0.9" />
            <circle cx="26" cy="16" r="0.6" fill="white" opacity="0.9" />
            {/* Mouth / speaker grille */}
            <rect x="13" y="24" width="14" height="2" rx="1" fill="#c4b5fd" opacity="0.5" />
            <rect x="16" y="27" width="8" height="1.5" rx="0.75" fill="#c4b5fd" opacity="0.35" />
            {/* Side ear panels */}
            <rect x="4" y="14" width="3" height="6" rx="1.5" fill="#7c3aed" opacity="0.8" />
            <rect x="33" y="14" width="3" height="6" rx="1.5" fill="#7c3aed" opacity="0.8" />
        </svg>
    );
}

// ─── Chat bubble component ─────────────────────────────────────────────────────
function ChatMessage({ msg, isNew }) {
    const isBot = msg.from === "bot";
    return (
        <div
            className={cn(
                "flex items-end gap-2 mb-4",
                isBot ? "justify-start" : "justify-end",
                isNew ? (isBot ? "chat-msg-in-left" : "chat-msg-in-right") : ""
            )}
        >
            {isBot && (
                <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 mb-0.5 overflow-hidden p-0.5">
                    <AILogo size={22} />
                </div>
            )}
            <div
                className={cn(
                    "max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                    isBot
                        ? "bg-card border border-border rounded-bl-sm text-left"
                        : "bg-primary text-primary-foreground rounded-br-sm text-right"
                )}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.text) }}
            />
            {!isBot && (
                <div className="w-7 h-7 rounded-full bg-primary/80 flex items-center justify-center shrink-0 mb-0.5">
                    <User size={14} className="text-primary-foreground" />
                </div>
            )}
        </div>
    );
}

// ─── Typing dots ───────────────────────────────────────────────────────────────
function TypingIndicator() {
    return (
        <div className="flex items-end gap-2 mb-4 justify-start">
            <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0 overflow-hidden p-0.5">
                <AILogo size={22} />
            </div>
            <div className="bg-card border border-border px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
                <span className="typing-dot" />
                <span className="typing-dot" style={{ animationDelay: "0.18s" }} />
                <span className="typing-dot" style={{ animationDelay: "0.36s" }} />
            </div>
        </div>
    );
}

// ─── Quick suggestion chips ────────────────────────────────────────────────────
const SUGGESTIONS = ["Projects", "Skills", "Education", "Certifications", "How to contact?", "Achievements"];

// ─── Main chatbot component ────────────────────────────────────────────────────
export const PortfolioChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 0,
            from: "bot",
            text: "Hey! 👋 I'm Issac's portfolio assistant. Ask me anything — his skills, projects, education, achievements, or how to hire him! 🚀",
        },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [newMsgId, setNewMsgId] = useState(null);
    const [unread, setUnread] = useState(1);
    const bottomRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setUnread(0);
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [isOpen]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const sendMessage = (text) => {
        const trimmed = (text || input).trim();
        if (!trimmed) return;

        const userMsg = { id: Date.now(), from: "user", text: trimmed };
        setMessages((prev) => [...prev, userMsg]);
        setNewMsgId(userMsg.id);
        setInput("");
        setIsTyping(true);

        const delay = 600 + Math.random() * 600;
        setTimeout(() => {
            const response = getResponse(trimmed);
            const botMsg = { id: Date.now() + 1, from: "bot", text: response };
            setMessages((prev) => [...prev, botMsg]);
            setNewMsgId(botMsg.id);
            setIsTyping(false);
            if (!isOpen) setUnread((n) => n + 1);
        }, delay);
    };

    const handleKey = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <>
            <style>{`
        @keyframes chatMsgLeft {
          from { opacity: 0; transform: translateX(-16px) scale(0.95); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes chatMsgRight {
          from { opacity: 0; transform: translateX(16px) scale(0.95); }
          to   { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes chatWindowIn {
          from { opacity: 0; transform: scale(0.85) translateY(24px); transform-origin: bottom right; }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes chatWindowOut {
          from { opacity: 1; transform: scale(1) translateY(0); transform-origin: bottom right; }
          to   { opacity: 0; transform: scale(0.85) translateY(24px); }
        }
        @keyframes bubblePop {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.18); }
          70%  { transform: scale(0.93); }
          100% { transform: scale(1); }
        }
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30%            { transform: translateY(-5px); opacity: 1; }
        }
        @keyframes badgePop {
          0%   { transform: scale(0); }
          70%  { transform: scale(1.25); }
          100% { transform: scale(1); }
        }
        @keyframes sparkleFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
          50%       { transform: translateY(-4px) rotate(15deg); opacity: 1; }
        }
        .chat-window-open  { animation: chatWindowIn  0.38s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .chat-window-close { animation: chatWindowOut 0.28s cubic-bezier(0.4, 0, 1, 1) both; }
        .chat-msg-in-left  { animation: chatMsgLeft  0.35s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .chat-msg-in-right { animation: chatMsgRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .typing-dot {
          display: inline-block;
          width: 7px; height: 7px;
          border-radius: 50%;
          background: hsl(var(--primary));
          animation: typingDot 1s ease-in-out infinite;
        }
        .fab-btn { animation: none; }
        .fab-btn:hover { animation: bubblePop 0.4s ease; }
        .fab-badge { animation: badgePop 0.4s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .sparkle-icon { animation: sparkleFloat 2.5s ease-in-out infinite; }
        .chat-scroll::-webkit-scrollbar { width: 4px; }
        .chat-scroll::-webkit-scrollbar-track { background: transparent; }
        .chat-scroll::-webkit-scrollbar-thumb { background: hsl(var(--primary)/0.3); border-radius: 4px; }
        .chip-btn {
          transition: background 0.2s, color 0.2s, transform 0.15s, box-shadow 0.2s;
        }
        .chip-btn:hover {
          background: hsl(var(--primary));
          color: hsl(var(--primary-foreground));
          transform: translateY(-2px);
          box-shadow: 0 4px 12px hsl(var(--primary)/0.3);
        }
        .chip-btn:active { transform: scale(0.96); }
      `}</style>

            {/* ── Floating Action Button ───────────────────────────────── */}
            <button
                onClick={() => setIsOpen((v) => !v)}
                aria-label="Toggle chatbot"
                className="fab-btn fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 text-primary-foreground shadow-lg shadow-violet-500/40 flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/60 hover:from-violet-500 hover:to-indigo-600"
            >
                {isOpen ? (
                    <X size={22} className="transition-transform duration-300" />
                ) : (
                    <AILogo size={32} />
                )}

                {/* Unread badge */}
                {!isOpen && unread > 0 && (
                    <span className="fab-badge absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-background">
                        {unread}
                    </span>
                )}
            </button>

            {/* ── Chat Window ─────────────────────────────────────────── */}
            {isOpen && (
                <div
                    className="chat-window-open fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-8rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-border"
                    style={{ background: "hsl(var(--background))" }}
                >
                    {/* Header */}
                    <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 border-b border-border shrink-0">
                        <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-violet-500/20 to-indigo-500/20 border border-primary/40 flex items-center justify-center overflow-hidden p-1">
                            <AILogo size={30} />
                            <span className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-background shadow-sm" />
                        </div>
                        <div className="flex-1 text-left">
                            <p className="font-semibold text-sm leading-tight">Issac's Portfolio Assistant</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <Sparkles size={10} className="sparkle-icon text-primary" />
                                Ask me anything about Issac
                            </p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1.5 rounded-full hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors duration-200"
                        >
                            <Minimize2 size={16} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto chat-scroll px-4 pt-4 pb-2">
                        {messages.map((msg) => (
                            <ChatMessage key={msg.id} msg={msg} isNew={msg.id === newMsgId} />
                        ))}
                        {isTyping && <TypingIndicator />}
                        <div ref={bottomRef} />
                    </div>

                    {/* Quick chips */}
                    <div className="px-3 pt-2 pb-1 flex gap-2 overflow-x-auto shrink-0" style={{ scrollbarWidth: "none" }}>
                        {SUGGESTIONS.map((s) => (
                            <button
                                key={s}
                                onClick={() => sendMessage(s)}
                                className="chip-btn shrink-0 text-xs px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-foreground/80 font-medium whitespace-nowrap"
                            >
                                {s}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="flex items-center gap-2 px-3 py-3 border-t border-border shrink-0 bg-card/50">
                        <input
                            ref={inputRef}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKey}
                            placeholder="Ask about skills, projects…"
                            className="flex-1 bg-secondary/50 text-sm rounded-full px-4 py-2.5 outline-none border border-transparent focus:border-primary/50 transition-colors duration-200 placeholder:text-muted-foreground"
                        />
                        <button
                            onClick={() => sendMessage()}
                            disabled={!input.trim()}
                            className={cn(
                                "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200",
                                input.trim()
                                    ? "bg-primary text-primary-foreground hover:scale-110 hover:shadow-md hover:shadow-primary/30 active:scale-95"
                                    : "bg-secondary/50 text-muted-foreground cursor-not-allowed"
                            )}
                        >
                            <Send size={15} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};
