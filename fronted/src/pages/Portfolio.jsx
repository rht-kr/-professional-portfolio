import { useEffect, useRef } from "react";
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
import GlobalUtilities from "../components/GlobalUtilities";
import PortfolioAssistant from "../components/PortfolioAssistant";
import usePageVisibility from "../hooks/usePageVisibility";

const Portfolio = () => {
    const pageRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const pageIsVisible = usePageVisibility();

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
            if (!prefersReducedMotion) {
                gsap.utils.toArray(".section").forEach((section) => {
                    const content = section.querySelector(".container");
                    if (!content) return;
                    gsap.fromTo(content,
                        { y: 30 },
                        {
                            y: 0,
                            duration: 0.8,
                            ease: "power3.out",
                            immediateRender: false,
                            scrollTrigger: { trigger: section, start: "top 84%", once: true },
                        }
                    );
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

    return (
        <div className={`portfolio-page${pageIsVisible ? "" : " page-hidden"}`} ref={pageRef}>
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
