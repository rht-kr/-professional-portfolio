import { GraduationCap } from "lucide-react";

const EducationSection = () => (
    <section className="section" id="experience">
        <div className="container education-layout">
            <div className="section-heading">
                <span className="eyebrow">Education</span>
                <h2 className="education-title">B.Tech in Computer Science.</h2>
                <p className="education-summary">
                    Graduated in 2024 with a 7.69 CGPA. My studies shaped my interest in frontend engineering and full-stack development.
                </p>
            </div>
            <article className="education-card holographic-panel">
                <div className="education-mark"><GraduationCap size={24} /></div>
                <div className="education-content">
                    <span className="education-year">COMPLETED · 2024</span>
                    <h3>Degree details</h3>
                    <dl className="education-facts">
                        <div><dt>Qualification</dt><dd>B.Tech</dd></div>
                        <div><dt>Field of study</dt><dd>Computer Science</dd></div>
                        <div className="education-facts__score"><dt>CGPA</dt><dd>7.69</dd></div>
                    </dl>
                </div>
                <span className="education-watermark" aria-hidden="true">B.TECH</span>
            </article>
        </div>
    </section>
);

export default EducationSection;
