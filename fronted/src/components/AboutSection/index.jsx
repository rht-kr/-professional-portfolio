import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import AnimatedText from "../AnimatedText";

const AboutScene = lazy(() => import("./AboutScene"));

const AnimatedStat = ({ value, decimals = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.6 });
    const count = useMotionValue(0);
    const displayValue = useTransform(count, (current) => current.toFixed(decimals));

    useEffect(() => {
        if (!isInView) return undefined;
        const animation = animate(count, value, { duration: 1.1, ease: "easeOut" });
        return () => animation.stop();
    }, [count, isInView, value]);

    return <motion.span ref={ref}>{displayValue}</motion.span>;
};

const AboutSection = ({ pageIsVisible }) => {
    const visualRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const [visualIsVisible, setVisualIsVisible] = useState(false);
    const [sceneLoaded, setSceneLoaded] = useState(false);

    useEffect(() => {
        const node = visualRef.current;
        if (!node) return undefined;
        const observer = new IntersectionObserver(([entry]) => {
            setVisualIsVisible(entry.isIntersecting);
            if (entry.isIntersecting) setSceneLoaded(true);
        }, { threshold: 0.15 });
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="section" id="about">
            <div className="container about-layout">
                <div className="section-heading">
                    <span className="eyebrow">About the developer</span>
                    <h2 className="about-heading-name">Rohit Kumar</h2>
                    <p className="about-heading-tagline">Engineering useful ideas into polished products.</p>
                    <p className="about-heading-description">
                        I’m a Full Stack Developer interested in frontend craft and end-to-end product development.
                        I enjoy bringing clear, intuitive experiences together with dependable application logic.
                    </p>
                </div>
                <article className="about-card holographic-panel">
                    <div className="about-card-heading">
                        <img
                            className="about-profile-image"
                            src="https://github.com/rht-kr.png?size=160"
                            alt="Rohit Kumar's GitHub profile photo"
                            loading="lazy"
                            decoding="async"
                        />
                        <span className="eyebrow">The developer behind the code</span>
                    </div>
                    <AnimatedText>
                        With a background in Computer Science, I work across React interfaces, Node.js services,
                        and data-driven applications. I value thoughtful details, maintainable code, and solutions
                        that make a real difference to the people using them.
                    </AnimatedText>
                    <div className="about-visual" ref={visualRef}>
                        {sceneLoaded && (
                            <Suspense fallback={<div className="about-visual__fallback">Loading profile frame</div>}>
                                <AboutScene active={visualIsVisible && pageIsVisible && !prefersReducedMotion} />
                            </Suspense>
                        )}
                        <span className="about-visual__label">ROHIT.DEV <i /> PROFILE FRAME</span>
                    </div>
                    <div className="about-interests"><Sparkles size={16} /><span>Frontend development · Full-stack products · Modern web technology</span></div>
                    <div className="stats">
                        <div className="stat"><strong>B.Tech</strong><span>Computer Science</span></div>
                        <div className="stat"><strong><AnimatedStat value={7.69} decimals={2} /></strong><span>CGPA</span></div>
                        <div className="stat"><strong><AnimatedStat value={2024} /></strong><span>Graduate</span></div>
                    </div>
                </article>
            </div>
        </section>
    );
};

export default AboutSection;
