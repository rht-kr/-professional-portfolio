import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { apiRequest } from "../services/api";

const featuredProjects = [
    {
        name: "YUWA Social Media Platform",
        description: "A social platform project built with React, Node.js, Express, MongoDB, JWT, and Socket.IO.",
    },
    {
        name: "RideGo",
        description: "A ride-booking project concept exploring real-time connections and map-based journeys.",
    },
    {
        name: "Bakery Website",
        description: "A web experience for showcasing a bakery’s products and brand.",
    },
    {
        name: "Memory Match Mania",
        description: "A browser-based memory game project built around matching pairs.",
    },
    {
        name: "UK Driving Test Pro",
        description: "A React and Vite application for practising UK driving theory questions, road signs, and driving knowledge.",
    },
    {
        name: "3D Interactive Portfolio",
        description: "An immersive React portfolio with Three.js scenes, interactive project cards, and motion effects.",
    },
];

const localAnswer = (question) => {
    const text = question.toLowerCase();
    if (text.includes("resume") || text.includes("cv")) {
        return {
            text: "You can download Rohit’s resume here.",
            links: [{ label: "Download resume", href: "/Rohit-Kumar-Resume.pdf", download: true }],
        };
    }
    if (text.includes("contact") || text.includes("hire") || text.includes("email")) {
        return {
            text: "Use the contact form or send an email directly.",
            links: [
                { label: "Contact form", href: "#contact" },
                { label: "Email Rohit", href: "mailto:rht.kr16@gmail.com" },
            ],
        };
    }
    if (text.includes("linkedin")) {
        return {
            text: "Here is Rohit’s LinkedIn profile.",
            links: [{ label: "Open LinkedIn", href: "https://www.linkedin.com/in/rht-kr16/", external: true }],
        };
    }
    if (text.includes("github") || text.includes("repository") || text.includes("repo")) {
        return {
            text: "Rohit’s public repositories and profile are available on GitHub.",
            links: [{ label: "Open GitHub", href: "https://github.com/rht-kr", external: true }],
        };
    }
    if (text.includes("skill") || text.includes("technology") || text.includes("tech stack") || text.includes("tools")) {
        return {
            text: "The listed toolkit includes React, JavaScript, HTML5, CSS3, Bootstrap, Java, SQL, Node.js, Express, MongoDB, Git, and GitHub.",
            links: [{ label: "Explore skills", href: "#skills" }],
        };
    }
    const project = featuredProjects.find(({ name }) => text.includes(name.toLowerCase()));
    if (project || text.includes("project") || text.includes("work")) {
        const projectsToDescribe = project ? [project] : featuredProjects;
        return {
            text: projectsToDescribe.map(({ name, description }) => `${name}: ${description}`).join("\n\n"),
            links: [{ label: "Browse projects", href: "#projects" }],
        };
    }
    if (text.includes("education") || text.includes("degree") || text.includes("cgpa")) {
        return {
            text: "The portfolio lists a B.Tech in Computer Science, completed in 2024, with a CGPA of 7.69.",
            links: [{ label: "View education", href: "#experience" }],
        };
    }
    return {
        text: "I can help with the listed skills, featured projects, education, resume, GitHub, LinkedIn, and contact options. I don’t have verified information for that question.",
        links: [
            { label: "Contact Rohit", href: "#contact" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/rht-kr16/", external: true },
        ],
    };
};

const PortfolioAssistant = () => {
    const [open, setOpen] = useState(false);
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([{
        id: "welcome",
        role: "assistant",
        text: "Hi! Ask me about Rohit’s skills, projects, education, resume, or contact links.",
        links: [],
    }]);
    const [loading, setLoading] = useState(false);
    const [aiEnabled, setAiEnabled] = useState(false);
    const [modeMessage, setModeMessage] = useState("Using verified portfolio information.");
    const inputRef = useRef(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();
        apiRequest("/api/assistant/status", { signal: controller.signal })
            .then((data) => {
                if (!controller.signal.aborted && data.enabled) {
                    setAiEnabled(true);
                    setModeMessage("AI responses enabled.");
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) setModeMessage("AI is offline; local portfolio answers are available.");
            });
        return () => controller.abort();
    }, []);

    useEffect(() => {
        if (open) inputRef.current?.focus();
    }, [open]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "end",
        });
    }, [messages]);

    const submitQuestion = async (event) => {
        event.preventDefault();
        const prompt = question.trim();
        if (!prompt || loading) return;

        const userMessage = { id: `${Date.now()}-user`, role: "user", text: prompt, links: [] };
        setMessages((current) => [...current, userMessage]);
        setQuestion("");
        setLoading(true);

        let answer;
        if (aiEnabled) {
            try {
                const data = await apiRequest("/api/assistant", {
                    method: "POST",
                    body: JSON.stringify({ question: prompt }),
                });
                answer = { text: data.answer, links: [] };
            } catch {
                setAiEnabled(false);
                setModeMessage("AI is unavailable; answering from verified portfolio information.");
                answer = localAnswer(prompt);
            }
        } else {
            answer = localAnswer(prompt);
        }

        setMessages((current) => [...current, {
            id: `${Date.now()}-assistant`,
            role: "assistant",
            ...answer,
        }]);
        setLoading(false);
    };

    return (
        <div className={`portfolio-assistant${open ? " portfolio-assistant--open" : ""}`}>
            {open && (
                <section className="assistant-panel" id="portfolio-assistant-panel" aria-label="Portfolio AI assistant">
                    <header className="assistant-panel__header">
                        <span className="assistant-panel__icon"><Sparkles size={17} /></span>
                        <div>
                            <strong>ROHIT.DEV Assistant</strong>
                            <small>{modeMessage}</small>
                        </div>
                        <button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close assistant">
                            <X size={17} />
                        </button>
                    </header>
                    <div className="assistant-messages" aria-live="polite" aria-relevant="additions text">
                        {messages.map((message) => (
                            <article className={`assistant-message assistant-message--${message.role}`} key={message.id}>
                                <p>{message.text}</p>
                                {message.links.length > 0 && (
                                    <div className="assistant-message__links">
                                        {message.links.map((link) => (
                                            <a
                                                href={link.href}
                                                key={link.label}
                                                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                                {...(link.download ? { download: "Rohit-Kumar-Resume.pdf" } : {})}
                                            >
                                                {link.label}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </article>
                        ))}
                        {loading && <p className="assistant-thinking" role="status">Thinking…</p>}
                        <span ref={messagesEndRef} />
                    </div>
                    <form className="assistant-form" onSubmit={submitQuestion}>
                        <input
                            ref={inputRef}
                            value={question}
                            onChange={(event) => setQuestion(event.target.value)}
                            placeholder="Ask about skills or projects"
                            aria-label="Ask the portfolio assistant"
                            maxLength={1000}
                        />
                        <button className="icon-button" type="submit" disabled={loading || !question.trim()} aria-label="Send question">
                            <Send size={17} />
                        </button>
                    </form>
                </section>
            )}
            <button
                className="assistant-toggle"
                type="button"
                aria-expanded={open}
                aria-controls="portfolio-assistant-panel"
                aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
                onClick={() => setOpen((current) => !current)}
            >
                {open ? <X size={20} /> : <Bot size={21} />}
            </button>
        </div>
    );
};

export default PortfolioAssistant;
