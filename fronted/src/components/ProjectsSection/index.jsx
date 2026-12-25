import { ExternalLink, Mail } from "lucide-react";
import GithubIcon from "../GithubIcon";
import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiRequest } from "../../services/api";
import ProjectCard from "./ProjectCard";
import ProjectDemo from "./ProjectDemo";
import AnimatedText from "../AnimatedText";
import { Search, X } from "lucide-react";

const projects = [
    {
        title: "UK Driving Test Pro",
        repository: "uk-driving-test-pro",
        artwork: "road",
        mark: "UK",
        description: "A React and Vite application for practising UK driving theory questions, road signs, and driving knowledge.",
        language: "JavaScript",
        demoUrl: "https://uk-driving-test-pro.vercel.app",
    },
    {
        title: "My Node MongoDB Project",
        repository: "-my-node-mongodb-project",
        artwork: "data",
        mark: "DB",
        language: "JavaScript",
    },
    {
        title: "Yuwa Platform Project",
        repository: "yuwa_plateform_project",
        artwork: "social",
        mark: "YU",
    },
    {
        title: "React Project",
        repository: "react_project",
        artwork: "code",
        mark: "</>",
        language: "JavaScript",
    },
    {
        title: "Learn React",
        repository: "lern-react",
        artwork: "learning",
        mark: "LR",
        language: "JavaScript",
    },
    {
        title: "Zerodha Clone",
        repository: "Zerodha_Clone",
        artwork: "finance",
        mark: "Z",
    },
    {
        title: "Zerodha Main",
        repository: "Zerodha-main",
        artwork: "finance",
        mark: "ZM",
        language: "JavaScript",
    },
    {
        title: "Zerodha Clone",
        repository: "Zerodha-Clone",
        artwork: "finance",
        mark: "Z+",
    },
    {
        title: "Product React Props",
        repository: "product-react-props",
        artwork: "product",
        mark: "PR",
        description: "A React app demonstrating the use of array props.",
        language: "JavaScript",
    },
    {
        title: "My React First Product",
        repository: "my-react-first-product",
        artwork: "product",
        mark: "P",
        description: "A basic product component with custom styling.",
        language: "CSS",
    },
    {
        title: "Basic React App",
        repository: "basic-react-app",
        artwork: "code",
        mark: "V",
        description: "A basic React app built with Vite.",
        language: "JavaScript",
    },
    {
        title: "Spotify Clone",
        repository: "SPOTIFY-CLONE",
        artwork: "music",
        mark: "S",
        description: "A Spotify clone project.",
    },
    {
        title: "MongoDB CRUD Application",
        repository: "MongoDB-CRUD-Application",
        artwork: "data",
        mark: "DB",
        language: "JavaScript",
    },
    {
        title: "Weather Project",
        repository: "Weather_project",
        artwork: "weather",
        mark: "WX",
        description: "A weather project.",
        language: "JavaScript",
    },
    {
        title: "Hangman Project",
        repository: "hangman_project",
        artwork: "game",
        mark: "HM",
        description: "A Hangman game project.",
        language: "JavaScript",
    },
    {
        title: "Countdown Project",
        repository: "Countdown_project",
        artwork: "timer",
        mark: "00",
        description: "A countdown project.",
        language: "CSS",
    },
    {
        title: "Calculator Project",
        repository: "calculator_project",
        artwork: "calculator",
        mark: "+−",
        description: "A calculator project.",
        language: "HTML",
    },
    {
        title: "Digital Clock Project",
        repository: "digitalclock_project",
        artwork: "clock",
        mark: "12",
        description: "A digital clock project.",
        language: "CSS",
    },
    {
        title: "Alarm Project",
        repository: "alarm_project",
        artwork: "alarm",
        mark: "AL",
        description: "A digital clock project.",
        language: "JavaScript",
    },
    {
        title: "Website",
        repository: "Website",
        artwork: "web",
        mark: "W",
    },
    {
        title: "Apna College",
        repository: "apna_college",
        artwork: "learning",
        mark: "AC",
    },
    {
        title: "JavaScript Project 25 Days",
        repository: "Js_project_25Days",
        artwork: "code",
        mark: "25",
        description: "JavaScript practice projects across 25 days.",
        language: "HTML",
    },
    {
        title: "JavaScript Project 50",
        repository: "javaScript_project50",
        artwork: "code",
        mark: "50",
        description: "A collection of 50 projects built with HTML, CSS, and JavaScript.",
        language: "HTML",
    },
];

const featuredProjects = [
    {
        id: "3d-interactive-portfolio",
        title: "3D Interactive Portfolio",
        repository: "professional-portfolio",
        description: "An immersive 3D portfolio experience with animated scenes, interactive project cards, and cinematic motion.",
        techStack: ["React", "Three.js", "React Three Fiber", "Framer Motion"],
        imageUrl: "/project-previews/3d.svg",
        artwork: "3d",
        mark: "3D",
        githubUrl: "https://github.com/rht-kr/professional-portfolio",
        liveUrl: "",
    },
    {
        id: "yuwa-social-platform",
        title: "YUWA Social Media Platform",
        repository: "yuwa_plateform_project",
        description: "A social platform for profiles, posts, likes, comments, and following. The feed preview below shows the core interaction; the repository contains the full application source.",
        techStack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Socket.IO"],
        imageUrl: "/project-previews/social.jpg",
        artwork: "social",
        mark: "YU",
        githubUrl: "https://github.com/rht-kr/yuwa_plateform_project",
        liveUrl: "",
        demoType: "social",
    },
    {
        id: "ridego",
        title: "RideGo",
        description: "A ride-booking project concept exploring real-time connections and map-based journeys.",
        techStack: ["React", "Node.js", "Socket.IO", "Maps"],
        imageUrl: "/project-previews/road.jpg",
        artwork: "road",
        mark: "RG",
        githubUrl: "",
        liveUrl: "",
    },
    {
        id: "bakery-website",
        title: "Bakery Website",
        description: "A bakery storefront concept with a product catalogue and a simple cart interaction. The preview is interactive; order checkout is not connected to a live backend.",
        techStack: ["React", "Responsive UI", "Cart state"],
        imageUrl: "/project-previews/learning.jpg",
        artwork: "product",
        mark: "BK",
        demoType: "shop",
    },
    {
        id: "parking-lot-demo",
        title: "Smart Parking Lot",
        description: "A parking dashboard concept for checking spot availability and trying a reservation. This preview demonstrates the UI flow; it does not make a real booking.",
        techStack: ["React", "Responsive UI", "Booking flow"],
        imageUrl: "/project-previews/road.jpg",
        artwork: "road",
        mark: "P",
        demoType: "parking",
        githubUrl: "",
        liveUrl: "",
    },
    {
        id: "memory-match-mania",
        title: "Memory Match Mania",
        description: "A browser-based memory game project built around matching pairs.",
        techStack: [],
        imageUrl: "/project-previews/game.jpg",
        artwork: "game",
        mark: "MM",
        githubUrl: "",
        liveUrl: "",
    },
    {
        id: "uk-driving-test-pro",
        title: "UK Driving Test Pro",
        repository: "uk-driving-test-pro",
        description: "A React and Vite application for practising UK driving theory questions, road signs, and driving knowledge.",
        techStack: ["React", "Vite", "JavaScript"],
        imageUrl: "/project-previews/road.jpg",
        artwork: "road",
        mark: "UK",
        githubUrl: "https://github.com/rht-kr/uk-driving-test-pro",
        liveUrl: "https://uk-driving-test-pro.vercel.app",
    },
];

const projectPreviewImages = {
    "3d": "/project-previews/3d.svg",
    road: "/project-previews/road.jpg",
    data: "/project-previews/data.jpg",
    social: "/project-previews/social.jpg",
    code: "/project-previews/code.jpg",
    learning: "/project-previews/learning.jpg",
    finance: "/project-previews/finance.jpg",
    product: "/project-previews/learning.jpg",
    music: "/project-previews/music.jpg",
    weather: "/project-previews/weather.jpg",
    game: "/project-previews/game.jpg",
    timer: "/project-previews/timer.jpg",
    calculator: "/project-previews/code.jpg",
    clock: "/project-previews/timer.jpg",
    alarm: "/project-previews/timer.jpg",
    web: "/project-previews/learning.jpg",
};

const fallbackProjects = projects.map((project, index) => ({
    ...project,
    id: `fallback-${project.repository}`,
    imageUrl: projectPreviewImages[project.artwork] || projectPreviewImages.code,
    techStack: project.language ? [project.language] : [],
    githubUrl: `https://github.com/rht-kr/${project.repository}`,
    liveUrl: project.demoUrl,
    isFallback: true,
    previewIndex: index,
}));

const externalUrl = (value) => {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
        const url = new URL(value);
        return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
        return "";
    }
};

const normalizeApiProject = (project, index) => {
    const artwork = ["road", "data", "social", "code", "learning", "finance"][index % 6];
    return {
        id: project._id || `api-project-${index}`,
        title: typeof project.title === "string" && project.title.trim() ? project.title.trim() : "Untitled project",
        description: typeof project.description === "string" && project.description.trim()
            ? project.description.trim()
            : "Description not provided. Add verified project details in the admin dashboard.",
        imageUrl: externalUrl(project.imageUrl) || projectPreviewImages[artwork],
        techStack: Array.isArray(project.techStack) ? project.techStack.filter((item) => typeof item === "string" && item.trim()) : [],
        githubUrl: externalUrl(project.githubUrl),
        liveUrl: externalUrl(project.liveUrl),
        artwork,
        mark: project.title?.trim()?.slice(0, 2)?.toUpperCase() || "PR",
        previewIndex: index,
        isFallback: false,
    };
};

const ProjectsSection = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [detailsProject, setDetailsProject] = useState(null);
    const [otherProjects, setOtherProjects] = useState(fallbackProjects);
    const [searchTerm, setSearchTerm] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [technologyFilter, setTechnologyFilter] = useState("");
    const [loading, setLoading] = useState(true);
    const [sourceMessage, setSourceMessage] = useState("");
    const prefersReducedMotion = useReducedMotion();
    const detailsDialogRef = useRef(null);

    useEffect(() => {
        let active = true;

        const loadProjects = async () => {
            try {
                const data = await apiRequest("/api/projects");
                if (!Array.isArray(data.projects)) throw new Error("The projects API returned an invalid response.");
                if (!active) return;

                if (data.projects.length) {
                    setOtherProjects(data.projects.map(normalizeApiProject));
                } else {
                    setOtherProjects(fallbackProjects);
                    setSourceMessage("No projects are published in the API yet. Showing the existing local project list.");
                }
            } catch (error) {
                if (!active) return;
                setOtherProjects(fallbackProjects);
                setSourceMessage(`Projects could not be loaded (${error.message}). Showing the existing local project list.`);
            } finally {
                if (active) setLoading(false);
            }
        };

        loadProjects();
        return () => { active = false; };
    }, []);

    useEffect(() => {
        if (window.location.hash !== "#project-demo-check" && window.location.hash !== "#project-demo") return;
        const frame = requestAnimationFrame(() => {
            document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        if (loading || (window.location.hash !== "#project-demo-check" && window.location.hash !== "#project-demo")) return;
        const frame = requestAnimationFrame(() => {
            document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start", behavior: "instant" });
        });
        return () => cancelAnimationFrame(frame);
    }, [loading]);

    useEffect(() => {
        const timeout = window.setTimeout(() => setDebouncedSearch(searchTerm), 220);
        return () => window.clearTimeout(timeout);
    }, [searchTerm]);

    const archiveProjects = otherProjects.filter((project) => !featuredProjects.some((featured) => (
        featured.githubUrl && project.githubUrl?.toLowerCase() === featured.githubUrl.toLowerCase()
    )));
    const availableTechnologies = useMemo(() => [...new Set(
        [...featuredProjects, ...archiveProjects].flatMap((project) => project.techStack || [])
    )].sort((first, second) => first.localeCompare(second)), [archiveProjects]);
    const normalizedSearch = debouncedSearch.trim().toLocaleLowerCase();
    const matchesProject = (project) => {
        const searchableText = [
            project.title,
            project.description,
            ...(project.techStack || []),
        ].join(" ").toLocaleLowerCase();
        return (!normalizedSearch || searchableText.includes(normalizedSearch))
            && (!technologyFilter || project.techStack?.includes(technologyFilter));
    };
    const filteredFeaturedProjects = featuredProjects.filter(matchesProject);
    const filteredArchiveProjects = archiveProjects.filter(matchesProject);
    const isFiltering = Boolean(normalizedSearch || technologyFilter);
    const selectProject = (project) => {
        setSelectedProject(project);
        setDetailsProject(project);
    };

    const previewProject = (project) => {
        setSelectedProject(project);
        window.requestAnimationFrame(() => {
            document.getElementById("project-demo")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    };

    useEffect(() => {
        const dialog = detailsDialogRef.current;
        if (detailsProject && dialog && !dialog.open) dialog.showModal();
    }, [detailsProject]);

    const closeDetails = () => detailsDialogRef.current?.close();

    return (
        <section className="section" id="projects">
            <div className="container">
                <div className="section-heading projects-section-heading">
                    <span className="eyebrow">Portfolio projects</span>
                    <h2 className="projects-heading-title">Selected Work</h2>
                    <p className="projects-heading-summary">
                        Built to solve. Designed to feel right. Explore project write-ups, interactive previews, technologies, source repositories, and available live demos.
                    </p>
                </div>
                {loading && <p className="project-source-status" role="status">Loading projects…</p>}
                {!loading && sourceMessage && <p className="project-source-status project-source-status--fallback" role="status">{sourceMessage}</p>}
                <div className="project-discovery" role="search" aria-label="Find a project">
                    <label className="project-search">
                        <Search size={18} aria-hidden="true" />
                        <span className="sr-only">Search projects</span>
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                            placeholder="Search projects or technologies"
                        />
                    </label>
                    <label className="project-filter">
                        <span className="sr-only">Filter projects by technology</span>
                        <select value={technologyFilter} onChange={(event) => setTechnologyFilter(event.target.value)}>
                            <option value="">All technologies</option>
                            {availableTechnologies.map((technology) => (
                                <option key={technology} value={technology}>{technology}</option>
                            ))}
                        </select>
                    </label>
                </div>
                <div className="project-grid">
                    {filteredFeaturedProjects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} prefersReducedMotion={prefersReducedMotion} onSelect={selectProject} onPreview={previewProject} />
                    ))}
                </div>
                {filteredFeaturedProjects.length === 0 && filteredArchiveProjects.length === 0 && (
                    <p className="project-empty-state" role="status">No projects match that search. Try another name or technology.</p>
                )}
                {filteredArchiveProjects.length > 0 && (
                    <details className="project-archive" open={isFiltering}>
                        <summary>Explore {filteredArchiveProjects.length} more projects</summary>
                        <div className="project-grid project-grid--archive">
                            {filteredArchiveProjects.map((project, index) => (
                                <ProjectCard
                                    key={project.id || project._id || project.repository || index}
                                    project={project}
                                    index={index + featuredProjects.length}
                                    prefersReducedMotion={prefersReducedMotion}
                                    onSelect={selectProject}
                                    onPreview={previewProject}
                                />
                            ))}
                        </div>
                    </details>
                )}
                <dialog
                    className="project-details-dialog"
                    ref={detailsDialogRef}
                    aria-labelledby="project-details-title"
                    onCancel={() => setDetailsProject(null)}
                    onClose={() => setDetailsProject(null)}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) closeDetails();
                    }}
                >
                    {detailsProject && (
                        <article>
                            <header className="project-details-dialog__header">
                                <div>
                                    <span className="eyebrow">Project details</span>
                                    <h2 id="project-details-title">{detailsProject.title}</h2>
                                </div>
                                <button className="icon-button" type="button" onClick={closeDetails} aria-label="Close project details">
                                    <X size={19} />
                                </button>
                            </header>
                            {detailsProject.imageUrl && (
                                <img className="project-details-dialog__image" src={detailsProject.imageUrl} alt={`${detailsProject.title} project preview`} />
                            )}
                            <p>{detailsProject.description || "A project from my developer portfolio."}</p>
                            {detailsProject.techStack?.length > 0 && (
                                <div className="tags" aria-label="Technologies used">
                                    {detailsProject.techStack.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
                                </div>
                            )}
                            <div className="project-links">
                                {detailsProject.githubUrl && (
                                    <a className="button" href={detailsProject.githubUrl} target="_blank" rel="noopener noreferrer">
                                        <GithubIcon size={15} /> GitHub Repository
                                    </a>
                                )}
                                {detailsProject.liveUrl && (
                                    <a className="button primary" href={detailsProject.liveUrl} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink size={15} /> Live Demo
                                    </a>
                                )}
                                <a
                                    className="button"
                                    href="#contact"
                                    onClick={() => {
                                        const subject = `Question about ${detailsProject.title}`;
                                        const message = `Hi Rohit, I’d like to know more about ${detailsProject.title}.`;
                                        sessionStorage.setItem("portfolioContactSubject", subject);
                                        sessionStorage.setItem("portfolioContactMessage", message);
                                        window.dispatchEvent(new CustomEvent("portfolio-project-contact", { detail: { subject, message } }));
                                        closeDetails();
                                    }}
                                >
                                    <Mail size={15} /> Ask about project
                                </a>
                                <button className="button" type="button" onClick={closeDetails}>Close details</button>
                            </div>
                        </article>
                    )}
                </dialog>
                <section
                    className={`glass-card demo-panel${selectedProject ? " demo-panel--selected" : ""}`}
                    id="project-demo"
                    aria-live="polite"
                    key={selectedProject?.id || "demo-empty"}
                >
                    <span id="project-demo-check" className="demo-anchor" aria-hidden="true" />
                    <h2 className="demo-panel__heading">Project Demo</h2>
                    {selectedProject ? (
                        <>
                            <AnimatedText as="h3">{selectedProject.title}</AnimatedText>
                            <AnimatedText>{selectedProject.description || "A project from my developer portfolio."}</AnimatedText>
                            {selectedProject.techStack?.length > 0 && (
                                <div className="tags" aria-label="Technologies">
                                    {selectedProject.techStack.map((technology, tagIndex) => (
                                        <span className="tag" key={technology} style={{ "--tag-index": tagIndex }}>{technology}</span>
                                    ))}
                                </div>
                            )}
                            {selectedProject.liveUrl ? (
                                <div className="demo-preview" aria-label={`${selectedProject.title} live demo preview`}>
                                    <div className="demo-preview-bar" aria-hidden="true">
                                        <span /><span /><span />
                                        <span className="demo-preview-address">{selectedProject.liveUrl}</span>
                                    </div>
                                    <iframe
                                        key={selectedProject.liveUrl}
                                        src={selectedProject.liveUrl}
                                        title={`${selectedProject.title} live demo`}
                                        loading="lazy"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                    />
                                </div>
                            ) : (
                                <div className="demo-preview-empty">
                                    {selectedProject.demoType ? (
                                        <ProjectDemo project={selectedProject} />
                                    ) : null}
                                    {selectedProject.imageUrl && !selectedProject.demoType && (
                                        <img src={selectedProject.imageUrl} alt={`${selectedProject.title} visual preview`} loading="lazy" />
                                    )}
                                    {!selectedProject.demoType && <div><span>Project preview</span><p>This project does not have a live deployment yet. Add a verified live URL in the project settings to enable an interactive demo.</p></div>}
                                </div>
                            )}
                            <div className="project-links demo-panel-links">
                                {selectedProject.liveUrl && (
                                    <a className="button primary" href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer">
                                        <ExternalLink size={15} /> Open Live Demo
                                    </a>
                                )}
                                {selectedProject.githubUrl && (
                                    <a className="button" href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                                        <GithubIcon size={15} /> View GitHub Repository
                                    </a>
                                )}
                                <a
                                    className="button"
                                    href="#contact"
                                    onClick={() => {
                                        const subject = `Question about ${selectedProject.title}`;
                                        sessionStorage.setItem("portfolioContactSubject", subject);
                                        sessionStorage.setItem(
                                            "portfolioContactMessage",
                                            `Hi Rohit, I’d like to know more about ${selectedProject.title}.`
                                        );
                                        window.dispatchEvent(new CustomEvent("portfolio-project-contact", {
                                            detail: { subject, message: `Hi Rohit, I’d like to know more about ${selectedProject.title}.` },
                                        }));
                                    }}
                                >
                                    <Mail size={15} /> Ask about project
                                </a>
                            </div>
                        </>
                    ) : (
                        <>
                            <AnimatedText as="h3">Explore the work behind the interface.</AnimatedText>
                            <AnimatedText>Choose a project to open its write-up, try an interactive preview, or visit its source repository.</AnimatedText>
                        </>
                    )}
                </section>
            </div>
        </section>
    );
};

export default ProjectsSection;
