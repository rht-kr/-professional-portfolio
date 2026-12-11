import { useRef, useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { motion } from "framer-motion";
import GithubIcon from "../GithubIcon";
import AnimatedText from "../AnimatedText";

const ProjectCard = ({ project, index, prefersReducedMotion, onSelect }) => {
    const [imageFailed, setImageFailed] = useState(false);
    const cardRef = useRef(null);

    const tiltCard = (event) => {
        const card = cardRef.current;
        if (!card || prefersReducedMotion) return;

        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        const intensity = event.pointerType === "touch" ? 4 : 9;
        card.style.setProperty("--card-pointer-x", `${((x + 0.5) * 100).toFixed(1)}%`);
        card.style.setProperty("--card-pointer-y", `${((y + 0.5) * 100).toFixed(1)}%`);
        card.style.setProperty("--card-tilt-x", `${(-y * intensity).toFixed(2)}deg`);
        card.style.setProperty("--card-tilt-y", `${(x * intensity).toFixed(2)}deg`);
    };

    const resetTilt = () => {
        cardRef.current?.style.setProperty("--card-tilt-x", "0deg");
        cardRef.current?.style.setProperty("--card-tilt-y", "0deg");
        cardRef.current?.style.setProperty("--card-pointer-x", "50%");
        cardRef.current?.style.setProperty("--card-pointer-y", "50%");
    };

    return (
        <motion.div
            className="project-card-reveal"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, rotateX: 4 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.58, delay: (index % 3) * 0.08, ease: "easeOut" }}
        >
            <article
                className="project-card"
                ref={cardRef}
                style={{
                    "--card-tilt-x": "0deg",
                    "--card-tilt-y": "0deg",
                    "--card-pointer-x": "50%",
                    "--card-pointer-y": "50%",
                }}
                onPointerMove={tiltCard}
                onPointerLeave={resetTilt}
                onPointerCancel={resetTilt}
                onPointerUp={resetTilt}
            >
                <div className={`project-card__visual project-preview--${project.artwork || "code"}`}>
                    {project.imageUrl && !imageFailed ? (
                        <img
                            className="project-card__image"
                            src={project.imageUrl}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            onError={() => setImageFailed(true)}
                        />
                    ) : (
                        <span className="project-card__monogram" aria-hidden="true">{project.mark || "RK"}</span>
                    )}
                    <span className="project-card__index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="project-card__visual-label">Selected work</span>
                </div>
                <div className="project-body">
                    <div className="project-card__title-row">
                        <AnimatedText as="h3">{project.title}</AnimatedText>
                        <span className="project-card__status"><i /> Project</span>
                    </div>
                    <AnimatedText>{project.description || "A project from my developer portfolio."}</AnimatedText>
                    {project.techStack?.length > 0 && (
                        <div className="tags" aria-label="Technologies">
                            {project.techStack.map((technology, tagIndex) => (
                                <span className="tag" key={technology} style={{ "--tag-index": tagIndex }}>{technology}</span>
                            ))}
                        </div>
                    )}
                    <div className="project-links">
                        {project.githubUrl && (
                            <a className="button project-card__action" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} source on GitHub`}>
                                <GithubIcon size={15} /> Code
                            </a>
                        )}
                        {project.liveUrl ? (
                            <a className="button project-card__action" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`}>
                                <ExternalLink size={15} /> Live
                            </a>
                        ) : (
                            <button
                                className="button project-card__action"
                                type="button"
                                disabled
                                title="A live demo URL has not been added for this project."
                                aria-label={`${project.title} live demo is not available`}
                            >
                                <ExternalLink size={15} /> Not deployed
                            </button>
                        )}
                        <button className="project-details-link" type="button" onClick={() => onSelect(project)}>
                            <Play size={14} /> Details
                        </button>
                    </div>
                </div>
            </article>
        </motion.div>
    );
};

export default ProjectCard;
