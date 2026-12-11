import { ArrowUpRight, GraduationCap } from "lucide-react";
import AnimatedText from "../AnimatedText";

const EducationSection = () => (
    <section className="section" id="experience">
        <div className="container education-layout">
            <div className="section-heading">
                <span className="eyebrow">Experience & Education</span>
                <AnimatedText as="h2">A foundation in computer science. A focus on building what’s next.</AnimatedText>
            </div>
            <article className="education-card holographic-panel">
                <div className="education-mark"><GraduationCap size={24} /></div>
                <div className="education-content">
                    <span className="education-year">2024</span>
                    <AnimatedText as="h3">B.Tech in Computer Science</AnimatedText>
                    <AnimatedText>Computer Science graduate with a strong interest in frontend engineering and full-stack development.</AnimatedText>
                    <div className="education-result"><span>CGPA</span><strong>7.69</strong><ArrowUpRight size={17} /></div>
                </div>
                <span className="education-watermark" aria-hidden="true">B.TECH</span>
            </article>
        </div>
    </section>
);

export default EducationSection;
