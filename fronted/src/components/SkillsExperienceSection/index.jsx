import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const SkillsScene = lazy(() => import("./SkillsScene"));

const skills = [
    { name: "React", image: "/skill-icons/react.svg", detail: "Used to build this portfolio and interactive React interfaces." },
    { name: "JavaScript", image: "/skill-icons/javascript.svg", detail: "Used across the frontend and Node.js application code." },
    { name: "HTML5", image: "/skill-icons/html5.svg", detail: "Semantic structure for web pages and accessible interfaces." },
    { name: "CSS3", image: "/skill-icons/css3.svg", detail: "Responsive layouts, themes, animations, and portfolio styling." },
    { name: "Bootstrap", image: "/skill-icons/bootstrap.svg", detail: "Part of the frontend toolkit listed for this portfolio." },
    { name: "Java", image: "/skill-icons/java.svg", detail: "Part of the programming languages in this developer toolkit." },
    { name: "SQL", image: "/skill-icons/sql.svg", detail: "Relational data querying in the listed database toolkit." },
    { name: "Node.js", image: "/skill-icons/nodejs.svg", detail: "Used for the portfolio's Express API and server-side JavaScript." },
    { name: "Express", image: "/skill-icons/express.svg", detail: "Used for portfolio API routes, contact submissions, and project data." },
    { name: "MongoDB", image: "/skill-icons/mongodb.svg", detail: "Used by the portfolio backend to store projects and contact messages." },
    { name: "Git", image: "/skill-icons/git.svg", detail: "Version control for the portfolio and development workflow." },
    { name: "GitHub", image: "/skill-icons/github.svg", detail: "Hosts public repositories and provides live repository data in this portfolio." },
];

const SkillsExperienceSection = ({ pageIsVisible }) => {
    const stageRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const [stageIsVisible, setStageIsVisible] = useState(false);
    const [sceneLoaded, setSceneLoaded] = useState(false);
    const [hoveredSkill, setHoveredSkill] = useState("");
    const [selectedSkill, setSelectedSkill] = useState(null);

    useEffect(() => {
        const node = stageRef.current;
        if (!node) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            setStageIsVisible(entry.isIntersecting);
            if (entry.isIntersecting) setSceneLoaded(true);
        }, { threshold: 0.15 });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const sceneActive = stageIsVisible && pageIsVisible && !prefersReducedMotion;

    return (
        <section className="section" id="skills">
            <div className="container">
                <div className="section-heading skills-section-heading">
                    <span className="eyebrow">Skills &amp; tools</span>
                    <h2 className="skills-heading-title">Technology Stack</h2>
                    <p className="skills-heading-summary">
                        Tools I use to build for the web, across modern frontend, backend, and data technologies.
                    </p>
                </div>
                <div className="skills-stage" ref={stageRef}>
                    {sceneLoaded && (
                        <Suspense fallback={<div className="skills-stage__fallback">Loading the 3D skill constellation</div>}>
                            <SkillsScene
                                active={sceneActive}
                                onHover={setHoveredSkill}
                                onSelect={(name) => {
                                    setSelectedSkill(skills.find((skill) => skill.name === name) || null);
                                }}
                            />
                        </Suspense>
                    )}
                    <div className="skills-stage__caption" aria-live="polite">
                        <span className="skills-stage__indicator" />
                        <span>{hoveredSkill || "Interactive 3D skill constellation"}</span>
                    </div>
                </div>
                <div className="skills-grid">
                    {skills.map(({ name, image }, index) => (
                        <button
                            className="skill-card"
                            key={name}
                            style={{ "--skill-index": index }}
                            type="button"
                            aria-pressed={selectedSkill?.name === name}
                            aria-label={`Show details for ${name}`}
                            onClick={() => setSelectedSkill(skills[index])}
                        >
                            <span className="skill-card-icon">
                                <img src={image} alt="" loading="lazy" decoding="async" />
                            </span>
                            <span>{name}</span>
                            <i aria-hidden="true" />
                        </button>
                    ))}
                </div>
                {selectedSkill && (
                    <div className="skill-detail holographic-panel" aria-live="polite">
                        <div>
                            <span className="eyebrow">Technology detail</span>
                            <h3>{selectedSkill.name}</h3>
                            <p>{selectedSkill.detail}</p>
                        </div>
                        <button className="icon-button" type="button" onClick={() => setSelectedSkill(null)} aria-label="Close skill details">
                            ×
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default SkillsExperienceSection;
