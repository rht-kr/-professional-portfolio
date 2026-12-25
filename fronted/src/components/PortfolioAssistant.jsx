import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Bot, Send, Sparkles, X } from "lucide-react";
import { apiRequest } from "../services/api";

const projects = [
    {
        name: "3D Interactive Portfolio",
        aliases: ["3d portfolio", "portfolio website", "rohit.dev"],
        purpose: "A personal portfolio that presents Rohit’s background, skills, selected work, and contact options in one place.",
        features: "Interactive 3D scenes, project write-ups and previews, live GitHub repository cards, a contact form, and this portfolio assistant.",
        stack: "React, Three.js, React Three Fiber, Framer Motion, GSAP, Express, and MongoDB.",
        techContext: "React builds the interface. React Three Fiber connects React components with Three.js to render the 3D scenes; Framer Motion and GSAP handle interface motion.",
        status: "This is the current portfolio project. Its source is public; the 3D scenes are part of the site experience.",
        repository: "https://github.com/rht-kr/professional-portfolio",
    },
    {
        name: "YUWA Social Media Platform",
        aliases: ["yuwa", "social media", "social platform", "instagram project", "facebook project"],
        purpose: "A social platform concept for people to create profiles, share posts, and interact with one another.",
        features: "The project profile describes authentication, profiles, posts, likes, comments, and following. Stories and real-time messaging are future ideas, not features I can confirm as complete.",
        stack: "React, Node.js, Express, MongoDB, JWT, and Socket.IO.",
        techContext: "At a high level, React is for the interface, Express/Node.js for API routes, MongoDB for stored records, JWT for authentication tokens, and Socket.IO for real-time communication. This explains the listed stack; it does not mean every feature is deployed.",
        status: "The portfolio has a small interactive feed preview. The full source repository is public; there is no verified live deployment URL listed here.",
        repository: "https://github.com/rht-kr/yuwa_plateform_project",
    },
    {
        name: "RideGo",
        aliases: ["ride booking", "ride sharing", "cab booking"],
        purpose: "A ride-booking project concept focused on connecting riders and drivers around a journey.",
        features: "The portfolio describes real-time connections and map-based journeys. Booking, payment, and production integrations are not confirmed here.",
        stack: "React, Node.js, Socket.IO, and maps.",
        techContext: "React can present the rider/driver interface, Node.js can provide the server, Socket.IO can carry real-time updates, and a maps service can display locations. The portfolio describes this as a concept.",
        status: "Concept/write-up in the portfolio; no verified live demo or source URL is listed.",
    },
    {
        name: "Bakery Website",
        aliases: ["bakery", "sweet crumbs", "ecommerce", "e-commerce", "online store", "shop"],
        purpose: "An online storefront concept where visitors can browse bakery products and add items to a cart.",
        features: "The portfolio preview lets visitors add bakery products to a local cart. It does not submit orders or process payments.",
        stack: "React and responsive frontend UI.",
        techContext: "React renders the catalogue and cart UI. The current preview keeps cart state in the browser; it has no order API.",
        status: "Interactive portfolio preview; checkout and order processing are not connected to a backend.",
    },
    {
        name: "Smart Parking Lot",
        aliases: ["parking", "parking lot", "parking app", "parking system"],
        purpose: "A parking dashboard concept for viewing available spaces and trying a reservation flow.",
        features: "The portfolio preview shows occupied, available, and reserved spaces. Reservations stay in the browser and are not sent to a backend.",
        stack: "React and responsive frontend UI.",
        techContext: "React renders the lot and reservation controls. The current preview updates local browser state and has no booking API.",
        status: "Interactive portfolio preview; it is not connected to a real parking service.",
    },
    {
        name: "Memory Match Mania",
        aliases: ["memory game", "matching game", "card game"],
        purpose: "A browser-based matching game designed around finding pairs and practicing memory.",
        features: "An interactive game experience. The portfolio does not list verified details for modes, scoring, or deployment.",
        stack: "Browser frontend project; a more detailed technology list is not published here.",
        techContext: "The portfolio does not publish enough stack details to explain the implementation choices.",
        status: "Project write-up; no verified live demo URL is listed.",
    },
    {
        name: "UK Driving Test Pro",
        aliases: ["driving test", "uk test", "theory test", "road signs"],
        purpose: "A practice app to help learners review UK driving theory questions and road signs.",
        features: "Theory practice, road-sign learning, and an interactive quiz experience.",
        stack: "React, Vite, and JavaScript.",
        techContext: "React provides the interactive quiz interface, while Vite supports local development and production builds.",
        status: "A live demo is available, along with a public source repository.",
        repository: "https://github.com/rht-kr/uk-driving-test-pro",
        liveUrl: "https://uk-driving-test-pro.vercel.app",
    },
];

const starterQuestions = [
    "Tell me about Rohit",
    "What does YUWA do?",
    "Show me the live projects",
    "How can I contact Rohit?",
];

const findProject = (question, additionalProjects = []) => {
    const text = question.toLowerCase();
    const curatedProject = projects.find((project) => [project.name.toLowerCase(), ...project.aliases].some((alias) => text.includes(alias)));
    if (curatedProject) return curatedProject;
    return additionalProjects.find((project) => text.includes(project.name.toLowerCase()));
};

const projectLinks = (project) => [
    ...(project.liveUrl ? [{ label: "Open live demo", href: project.liveUrl, external: true }] : []),
    ...(project.repository ? [{ label: "View source code", href: project.repository, external: true }] : []),
    { label: "See projects", href: "#projects" },
];

const describeProject = (project, hinglish) => ({
    text: hinglish
        ? `${project.name}\n\nKisliye: ${project.purpose}\n\nIsme kya hai: ${project.features}\n\nTech: ${project.stack}\n\nTech ka role: ${project.techContext}\n\nAbhi status: ${project.status}`
        : `${project.name}\n\nPurpose: ${project.purpose}\n\nWhat it includes: ${project.features}\n\nTech: ${project.stack}\n\nHow the listed tech fits: ${project.techContext}\n\nStatus: ${project.status}`,
    links: projectLinks(project),
});

const localAnswer = (question, additionalProjects = []) => {
    const text = question.toLowerCase();
    const hinglish = false;
    const project = findProject(question, additionalProjects);

    if (/\b(hi|hello|hey|namaste|नमस्ते)\b/i.test(question.trim())) {
        return {
            text: hinglish
                ? "Namaste! Main Rohit ke skills, education, projects, unke purpose, demo links aur contact details ke baare mein bata sakta hoon."
                : "Hi! I can explain Rohit’s background, skills, education, projects, project purpose, demos, and contact details.",
            links: [],
            suggestions: starterQuestions,
        };
    }
    if (text.includes("resume") || text.includes("cv")) {
        return {
            text: hinglish ? "Rohit ka CV yahan download kar sakte ho." : "You can download Rohit’s CV here.",
            links: [{ label: "Download CV", href: "/Rohit-Kumar-Resume.pdf", download: true }],
        };
    }
    if (text.includes("contact") || text.includes("hire") || text.includes("email") || text.includes("reach")) {
        return {
            text: hinglish
                ? "Rohit opportunities ke liye available hain. Contact form se message bhejo ya email par seedha likho."
                : "Rohit is available for opportunities. Use the contact form or email him directly.",
            links: [
                { label: "Contact form", href: "#contact" },
                { label: "Email Rohit", href: "mailto:rht.kr16@gmail.com" },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/rht-kr16/", external: true },
            ],
        };
    }
    if (text.includes("linkedin")) {
        return { text: "Here is Rohit’s LinkedIn profile.", links: [{ label: "Open LinkedIn", href: "https://www.linkedin.com/in/rht-kr16/", external: true }] };
    }
    if (project) return describeProject(project, hinglish);
    if (text.includes("github") || text.includes("repository") || text.includes("repo") || text.includes("code")) {
        return { text: "Rohit’s public repositories are available on GitHub. Project-specific source links are shown on the project cards when available.", links: [{ label: "Open GitHub", href: "https://github.com/rht-kr", external: true }, { label: "Browse projects", href: "#projects" }] };
    }
    if (text.includes("project") || text.includes("work") || text.includes("built") || text.includes("build")) {
        const allProjects = [...projects, ...additionalProjects.filter((item) => !projects.some((known) => known.name.toLowerCase() === item.name.toLowerCase()))];
        return {
            text: hinglish
                ? allProjects.map((item) => `${item.name}: ${item.purpose}`).join("\n\n")
                : allProjects.map((item) => `${item.name}: ${item.purpose}`).join("\n\n"),
            links: [{ label: "Browse project cards", href: "#projects" }],
        };
    }
    if (text.includes("why") || text.includes("kyu") || text.includes("kyun")) {
        if (text.includes("react") || text.includes("frontend")) {
            return { text: hinglish ? "React reusable UI components aur interactive screens banane mein help karta hai. Is portfolio mein cards, forms, assistant aur project previews React se render hote hain." : "React helps build reusable UI components and interactive screens. In this portfolio it renders the project cards, forms, assistant, and previews.", links: [{ label: "Explore projects", href: "#projects" }, { label: "Explore skills", href: "#skills" }] };
        }
        if (text.includes("node") || text.includes("express") || text.includes("backend") || text.includes("api")) {
            return { text: hinglish ? "Node.js aur Express server-side API routes chalate hain. Is portfolio mein projects, contact messages, authentication aur assistant status ke endpoints handle hote hain." : "Node.js and Express run server-side API routes. In this portfolio they handle project data, contact submissions, authentication, and assistant status.", links: [{ label: "View projects", href: "#projects" }, { label: "Contact Rohit", href: "#contact" }] };
        }
        if (text.includes("mongo") || text.includes("database") || text.includes("sql")) {
            return { text: hinglish ? "MongoDB document-style data store karta hai. Is portfolio ke backend mein project records aur contact messages MongoDB mein save hote hain." : "MongoDB stores document-style data. This portfolio backend uses it for project records and contact messages.", links: [{ label: "Explore projects", href: "#projects" }] };
        }
    }
    if (text.includes("skill") || text.includes("technology") || text.includes("tech stack") || text.includes("tools") || text.includes("stack")) {
        return {
            text: hinglish
                ? "Portfolio mein listed skills: React, JavaScript, HTML5, CSS3, Bootstrap, Java, SQL, Node.js, Express, MongoDB, Git aur GitHub. React UI ke liye, Node.js/Express APIs ke liye, aur MongoDB data store karne ke liye use hota hai."
                : "The listed toolkit is React, JavaScript, HTML5, CSS3, Bootstrap, Java, SQL, Node.js, Express, MongoDB, Git, and GitHub. React builds the interface, Node.js and Express handle APIs, and MongoDB stores application data.",
            links: [{ label: "Explore skills", href: "#skills" }],
        };
    }
    if (text.includes("education") || text.includes("degree") || text.includes("cgpa") || text.includes("college")) {
        return {
            text: hinglish
                ? "Portfolio ke mutabik Rohit ne 2024 mein Computer Science mein B.Tech complete kiya, CGPA 7.69 hai. College ka naam yahan listed nahi hai."
                : "The portfolio lists a B.Tech in Computer Science completed in 2024, with a CGPA of 7.69. A college name is not listed here.",
            links: [{ label: "View education", href: "#experience" }],
        };
    }
    if (text.includes("experience") || text.includes("employment") || text.includes("company") || text.includes("job history")) {
        return {
            text: hinglish
                ? "Portfolio mein Rohit ki employment history ya company details listed nahi hain. Verified profile mein B.Tech Computer Science (2024), projects aur skills diye gaye hain."
                : "The portfolio does not list employment history or company details. It does include Rohit’s Computer Science degree, projects, and skills.",
            links: [{ label: "LinkedIn profile", href: "https://www.linkedin.com/in/rht-kr16/", external: true }, { label: "Contact Rohit", href: "#contact" }],
        };
    }
    if (text.includes("service") || text.includes("what can rohit do") || text.includes("what does rohit do")) {
        return {
            text: hinglish
                ? "Portfolio par listed services: React frontend, responsive web apps, Node.js/Express backend, full-stack development aur API integration."
                : "The portfolio lists frontend development with React, responsive web apps, Node.js/Express backends, full-stack solutions, and API integration.",
            links: [{ label: "View services", href: "#services" }, { label: "Contact Rohit", href: "#contact" }],
        };
    }
    if (text.includes("about") || text.includes("who is") || text.includes("rohit") || text.includes("yourself") || text.includes("myself") || text.includes("background") || text.includes("mere bare") || text.includes("mere baare") || text.includes("meri detail") || text.includes("mera bare") || text.includes("apne bare")) {
        return {
            text: hinglish
                ? "Rohit Kumar ek Full Stack Developer hain aur Bangalore, India mein based hain. Unka focus responsive React interfaces aur Node.js/Express APIs par hai. Portfolio mein MongoDB ke saath project/contact data, B.Tech Computer Science (2024), CGPA 7.69, aur YUWA, UK Driving Test Pro, ROHIT.DEV jaise projects listed hain. Woh opportunities ke liye available hain."
                : "Rohit Kumar is a Full Stack Developer based in Bangalore, India, focused on responsive React interfaces and Node.js/Express APIs. His portfolio lists MongoDB-backed project and contact data, a B.Tech in Computer Science (2024, CGPA 7.69), and projects including YUWA, UK Driving Test Pro, and ROHIT.DEV. He is available for opportunities.",
            links: [{ label: "About Rohit", href: "#about" }, { label: "Download CV", href: "/Rohit-Kumar-Resume.pdf", download: true }],
        };
    }
    if (text.includes("assistant") || text.includes("what can you do")) {
        return {
            text: "I help visitors learn about Rohit, understand what each project is for, see its tech and demo status, and find the right source, resume, or contact link.",
            links: [{ label: "Browse projects", href: "#projects" }, { label: "Contact Rohit", href: "#contact" }],
        };
    }

    return {
        text: hinglish
            ? "Is sawal ke liye portfolio mein verified detail nahi mili. Main Rohit ke projects, skills, education, CV aur contact ke baare mein bata sakta hoon."
            : "I couldn’t find verified portfolio information for that. I can help with Rohit’s projects, skills, education, CV, and contact details.",
        links: [{ label: "Contact Rohit", href: "#contact" }, { label: "LinkedIn", href: "https://www.linkedin.com/in/rht-kr16/", external: true }],
        suggestions: starterQuestions.slice(1, 3),
    };
};

const PortfolioAssistant = () => {
    const [open, setOpen] = useState(false);
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([{
        id: "welcome",
        role: "assistant",
        text: "Hi! Ask me about Rohit, his projects and why they’re useful, the tech behind them, or how to get in touch.",
        links: [],
        suggestions: starterQuestions,
    }]);
    const [loading, setLoading] = useState(false);
    const [aiEnabled, setAiEnabled] = useState(false);
    const [apiProjects, setApiProjects] = useState([]);
    const [modeMessage, setModeMessage] = useState("Ready with verified portfolio information.");
    const inputRef = useRef(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        const controller = new AbortController();
        apiRequest("/api/assistant/status", { signal: controller.signal })
            .then((data) => {
                if (!controller.signal.aborted && data.enabled) {
                    setAiEnabled(true);
                    setModeMessage("AI enabled with portfolio facts.");
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) setModeMessage("Offline-ready · using portfolio information.");
            });
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        apiRequest("/api/projects", { signal: controller.signal })
            .then((data) => {
                if (controller.signal.aborted || !Array.isArray(data.projects)) return;
                setApiProjects(data.projects
                    .filter((project) => typeof project.title === "string" && project.title.trim())
                    .map((project) => {
                        const description = typeof project.description === "string" && project.description.trim()
                            ? project.description.trim()
                            : "No project description is listed in the API yet.";
                        const liveUrl = typeof project.liveUrl === "string" ? project.liveUrl : "";
                        return {
                            name: project.title.trim(),
                            aliases: [],
                            purpose: description,
                            features: description,
                            stack: Array.isArray(project.techStack) && project.techStack.length ? project.techStack.join(", ") : "No technology list is published for this project.",
                            techContext: "The project API does not publish a detailed explanation of how each technology is used.",
                            status: liveUrl ? `A live demo URL is listed: ${liveUrl}` : "No live demo URL is listed in the project API.",
                            repository: typeof project.githubUrl === "string" ? project.githubUrl : "",
                            liveUrl,
                        };
                    }));
            })
            .catch(() => {
                if (!controller.signal.aborted) setApiProjects([]);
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

    const submitQuestion = async (event, suggestedQuestion) => {
        event?.preventDefault();
        const prompt = (suggestedQuestion ?? question).trim();
        if (!prompt || loading) return;

        setMessages((current) => [...current, { id: `${Date.now()}-user`, role: "user", text: prompt, links: [] }]);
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
                setModeMessage("AI unavailable · using portfolio information.");
                answer = localAnswer(prompt, apiProjects);
            }
        } else {
            answer = localAnswer(prompt, apiProjects);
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
                <section className="assistant-panel" id="portfolio-assistant-panel" aria-label="ROHIT.DEV Assistant">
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
                                {message.links?.length > 0 && (
                                    <div className="assistant-message__links">
                                        {message.links.map((link) => (
                                            <a
                                                href={link.href}
                                                key={link.label}
                                                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                                {...(link.download ? { download: "Rohit-Kumar-Resume.pdf" } : {})}
                                            >
                                                {link.label}{link.external && <ArrowUpRight size={12} />}
                                            </a>
                                        ))}
                                    </div>
                                )}
                                {message.suggestions?.length > 0 && (
                                    <div className="assistant-suggestions" aria-label="Suggested questions">
                                        {message.suggestions.map((suggestion) => (
                                            <button key={suggestion} type="button" disabled={loading} onClick={() => submitQuestion(null, suggestion)}>
                                                {suggestion}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </article>
                        ))}
                        {loading && <p className="assistant-thinking" role="status">Putting together an answer…</p>}
                        <span ref={messagesEndRef} />
                    </div>
                    <form className="assistant-form" onSubmit={submitQuestion}>
                        <input
                            ref={inputRef}
                            value={question}
                            onChange={(event) => setQuestion(event.target.value)}
                            placeholder="Ask about Rohit or a project…"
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
