import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import SkillsExperienceSection from "../components/SkillsExperienceSection";
import EducationSection from "../components/EducationSection";
import ProjectsSection from "../components/ProjectsSection";
import GitHubSection from "../components/GitHubSection";
import ServicesSection from "../components/ServicesSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import CustomCursor from "../components/CustomCursor";
import MagneticInteraction from "../components/MagneticInteraction";
import GlobalUtilities from "../components/GlobalUtilities";
import PortfolioAssistant from "../components/PortfolioAssistant";
import usePageVisibility from "../hooks/usePageVisibility";

const SpaceTunnel = lazy(() => import("../components/SpaceTunnel"));

const Portfolio = () => {
    const pageRef = useRef(null);
    const loaderRef = useRef(null);
    const introTimelineRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const pageIsVisible = usePageVisibility();
    const [loading, setLoading] = useState(true);
    const [loadingProgress, setLoadingProgress] = useState(0);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
            if (!prefersReducedMotion) {
                gsap.utils.toArray(".section").forEach((section) => {
                    const content = section.querySelector(".container");
                    if (!content) return;
                    gsap.fromTo(content,
                        { autoAlpha: 0, y: 30 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: 0.8,
                            ease: "power3.out",
                            immediateRender: false,
                            scrollTrigger: { trigger: section, start: "top 84%", once: true },
                        }
                    );
                });
                gsap.to(".ambient-background", {
                    yPercent: 12,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".portfolio-main",
                        start: "top top",
                        end: "bottom bottom",
                        scrub: 1.2,
                    },
                });
                gsap.to(".hero-visual", {
                    yPercent: 14,
                    scale: 0.94,
                    ease: "none",
                    scrollTrigger: {
                        trigger: "#hero",
                        start: "top top",
                        end: "bottom top",
                        scrub: 1,
                    },
                });
            }
        }, pageRef);

        return () => context.revert();
    }, [prefersReducedMotion]);

    useEffect(() => {
        const loaderNode = loaderRef.current;
        if (prefersReducedMotion) {
            const timeout = window.setTimeout(() => setLoading(false), 80);
            return () => window.clearTimeout(timeout);
        }
        if (!loaderNode) {
            setLoading(false);
            return undefined;
        }

        const progress = { value: 0 };
        const timeline = gsap.timeline({ onComplete: () => setLoading(false) });
        introTimelineRef.current = timeline;
        timeline.to(progress, {
            value: 100,
            duration: 1.05,
            ease: "power2.out",
            onUpdate: () => setLoadingProgress(Math.round(progress.value)),
        });
        timeline.add(() => loaderNode.classList.add("intro-loader--exiting"), "-=0.08");
        timeline.to(loaderNode, {
            autoAlpha: 0,
            scale: 1.035,
            duration: 0.52,
            ease: "power2.inOut",
        }, "-=0.02");

        return () => {
            timeline.kill();
            introTimelineRef.current = null;
            if (loaderNode) gsap.killTweensOf(loaderNode);
        };
    }, [prefersReducedMotion]);

    const skipIntro = () => {
        introTimelineRef.current?.kill();
        if (loaderRef.current) gsap.killTweensOf(loaderRef.current);
        setLoading(false);
    };

    return (
        <div className={`portfolio-page${pageIsVisible ? "" : " page-hidden"}`} ref={pageRef}>
            {loading && (
                <div className="intro-loader" ref={loaderRef} role="presentation">
                    <div className="loader-particles" aria-hidden="true">
                        {Array.from({ length: 20 }, (_, index) => {
                            const angle = (index / 20) * Math.PI * 2;
                            const distance = 90 + (index % 4) * 24;
                            return (
                                <i
                                    className="loader-particle"
                                    key={index}
                                    style={{
                                        "--burst-x": `${Math.cos(angle) * distance}px`,
                                        "--burst-y": `${Math.sin(angle) * distance}px`,
                                        "--particle-delay": `${(index % 5) * 0.012}s`,
                                    }}
                                />
                            );
                        })}
                    </div>
                    <div className="loader-portal">
                        <span className="loader-wordmark">ROHIT<span>.DEV</span></span>
                    </div>
                    <div
                        className="loader-progress"
                        role="progressbar"
                        aria-label="Intro sequence progress"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={prefersReducedMotion ? 100 : loadingProgress}
                    >
                        <span className="loader-track">
                            <i style={{ width: `${prefersReducedMotion ? 100 : loadingProgress}%` }} />
                        </span>
                        <span>{prefersReducedMotion ? 100 : loadingProgress}%</span>
                    </div>
                    <span className="loader-caption">INITIALIZING DIGITAL SPACE</span>
                    <button className="button intro-skip" type="button" onClick={skipIntro}>
                        Skip intro
                    </button>
                </div>
            )}
            <div className="ambient-background" aria-hidden="true">
                {Array.from({ length: 8 }, (_, index) => <span className="ambient-particle" key={index} />)}
            </div>
            <div className="space-environment" aria-hidden="true">
                <Suspense fallback={null}>
                    <SpaceTunnel active={pageIsVisible && !prefersReducedMotion} />
                </Suspense>
            </div>
            <MagneticInteraction />
            <CustomCursor />
            <GlobalUtilities />
            <PortfolioAssistant />
            <Navbar />
            <main className="portfolio-main">
                <Hero pageIsVisible={pageIsVisible} />
                <AboutSection pageIsVisible={pageIsVisible} />
                <SkillsExperienceSection pageIsVisible={pageIsVisible} />
                <EducationSection />
                <ProjectsSection />
                <GitHubSection />
                <ServicesSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
};

export default Portfolio;
