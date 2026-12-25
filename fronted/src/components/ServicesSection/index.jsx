import { Code2, LayoutTemplate, ServerCog, Smartphone, Cable } from "lucide-react";
import AnimatedText from "../AnimatedText";

const services = [
    { icon: LayoutTemplate, title: "Frontend Development", text: "Responsive, accessible interfaces built with React and modern CSS." },
    { icon: ServerCog, title: "Backend Development", text: "Secure REST APIs, authentication and MongoDB data architecture." },
    { icon: Code2, title: "Full Stack Solutions", text: "Complete product development from interface to deployment." },
    { icon: Smartphone, title: "Responsive Web Applications", text: "Interfaces designed to work across desktop, tablet, and mobile screens." },
    { icon: Cable, title: "API Integration", text: "Connect frontend experiences with REST APIs and third-party services." },
];

const ServicesSection = () => (
    <section className="section" id="services">
        <div className="container">
            <div className="section-heading services-section-heading">
                <span className="eyebrow">How I can help</span>
                <h2 className="services-heading-title">Services</h2>
                <p className="services-heading-summary">What I can build, from responsive interfaces to complete full-stack applications.</p>
            </div>
            <div className="services-grid">
                {services.map(({ icon: Icon, title, text }) => (
                    <article className="service" key={title}>
                        <div className="service-icon"><Icon size={20} /></div>
                        <AnimatedText as="h3">{title}</AnimatedText><AnimatedText>{text}</AnimatedText>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default ServicesSection;
