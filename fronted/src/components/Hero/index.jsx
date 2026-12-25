import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, Download, Code2, Database, Server, ArrowUpRight } from "lucide-react";
import AnimatedText from "../AnimatedText";

const HeroScene = lazy(() => import("../HeroScene"));
const roleTitles = ["Full Stack Developer", "React Developer", "Java Developer"];
const intro = "I build responsive web applications from the interface to the API, using React, Node.js and MongoDB.";

const Hero = ({ pageIsVisible }) => {
    const sceneRef = useRef(null);
    const sceneIsVisible = useInView(sceneRef, { amount: 0.1 });
    const prefersReducedMotion = useReducedMotion();
    const [typedRole, setTypedRole] = useState(() => (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ? roleTitles[0] : ""
    ));

    useEffect(() => {
        if (prefersReducedMotion) return undefined;

        let timeoutId;
        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;
        const typeNextCharacter = () => {
            const currentRole = roleTitles[roleIndex];
            characterIndex += deleting ? -1 : 1;
            setTypedRole(currentRole.slice(0, characterIndex));

            if (!deleting && characterIndex === currentRole.length) {
                deleting = true;
                timeoutId = window.setTimeout(typeNextCharacter, 1100);
                return;
            }
            if (deleting && characterIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roleTitles.length;
                timeoutId = window.setTimeout(typeNextCharacter, 240);
                return;
            }
            timeoutId = window.setTimeout(typeNextCharacter, deleting ? 38 : 72);
        };

        timeoutId = window.setTimeout(typeNextCharacter, 120);
        return () => window.clearTimeout(timeoutId);
    }, [prefersReducedMotion]);

    return (
        <section className="hero" id="hero">
            <div className="container hero-grid">
                <motion.div
                    className="hero-copy"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                >
                    <span className="eyebrow availability"><i /> Available for opportunities</span>
                    <h1 aria-label="Hi, I’m Rohit Kumar.">
                        <span aria-hidden="true">Hi, I’m </span>
                        <span className="kinetic-name" aria-hidden="true">
                            <motion.span
                                className="kinetic-name__glyph"
                                initial={prefersReducedMotion ? false : { y: 14, rotateX: -16 }}
                                animate={{ y: 0, rotateX: 0 }}
                                transition={{ duration: 0.72, delay: 0.18, ease: [0.2, 0.78, 0.2, 1] }}
                            >
                                Rohit Kumar.
                            </motion.span>
                        </span>
                    </h1>
                    <div className="hero-role" aria-label="Full Stack Developer, React Developer, Java Developer">
                        <span aria-hidden="true">{typedRole}</span><i className="typing-cursor" aria-hidden="true" />
                    </div>
                    <AnimatedText className="hero-intro">{intro}</AnimatedText>
                    <div className="hero-buttons">
                        <a className="button primary" href="#projects">View selected work <ArrowDown size={17} /></a>
                        <a className="button" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
                        <a className="button" href="/Rohit-Kumar-Resume.pdf" download="Rohit-Kumar-Resume.pdf">
                            <Download size={17} /> Download CV
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    ref={sceneRef}
                    initial={{ opacity: 0, scale: 0.92, x: 24 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
                    role="img"
                    aria-label="Interactive 3D holographic developer avatar inside a neon portal with floating technology panels"
                >
                    <div className="hero-scene">
                        <Suspense fallback={<div className="scene-loading"><span />Building the 3D scene</div>}>
                            <HeroScene
                                active={sceneIsVisible && !prefersReducedMotion && pageIsVisible}
                                prefersReducedMotion={prefersReducedMotion}
                            />
                        </Suspense>
                    </div>
                    <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
                    <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
                    <div className="hero-tech-strip" aria-label="Core technologies">
                        <span><Code2 size={14} /> React</span>
                        <span><Server size={14} /> Node.js</span>
                        <span><Database size={14} /> MongoDB</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
