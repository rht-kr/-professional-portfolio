import { useEffect, useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { apiRequest } from "../../services/api";
import AnimatedText from "../AnimatedText";
import LinkedInIcon from "../LinkedInIcon";

const ContactSection = () => {
    const [form, setForm] = useState(() => ({
        name: "",
        email: "",
        subject: sessionStorage.getItem("portfolioContactSubject") || "",
        message: sessionStorage.getItem("portfolioContactMessage") || "",
    }));
    const [status, setStatus] = useState({ type: "", text: "", mailto: "" });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const subject = sessionStorage.getItem("portfolioContactSubject");
        const message = sessionStorage.getItem("portfolioContactMessage");
        if (subject || message) {
            sessionStorage.removeItem("portfolioContactSubject");
            sessionStorage.removeItem("portfolioContactMessage");
        }

        const prefillProject = (event) => {
            setForm((current) => ({
                ...current,
                subject: event.detail?.subject || current.subject,
                message: event.detail?.message || current.message,
            }));
            window.requestAnimationFrame(() => {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        };

        window.addEventListener("portfolio-project-contact", prefillProject);
        return () => window.removeEventListener("portfolio-project-contact", prefillProject);
    }, []);

    const submit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setStatus({ type: "", text: "", mailto: "" });
        const directEmail = `mailto:rht.kr16@gmail.com?subject=${encodeURIComponent(form.subject || "Portfolio inquiry")}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
        try {
            const result = await apiRequest("/api/contact", { method: "POST", body: JSON.stringify(form) });
            setStatus({
                type: "success",
                text: result.emailSent
                    ? "Your message has been sent."
                    : "Your message has been received. Email delivery is not configured yet.",
                mailto: result.emailSent ? "" : directEmail,
            });
            setForm({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            setStatus({
                type: "error",
                text: error instanceof TypeError
                    ? "The contact service could not be reached. You can email me directly instead."
                    : error.message,
                mailto: directEmail,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="section" id="contact">
            <div className="container contact-container">
                <div className="section-heading"><span className="eyebrow">Contact</span><AnimatedText as="h2">Let’s work together.</AnimatedText><AnimatedText>Have a project or opportunity? Send a message and I’ll get back to you.</AnimatedText></div>
                <div className="contact-grid">
                    <div className="contact-details">
                        <a className="contact-detail" href="mailto:rht.kr16@gmail.com"><Mail size={18} /><span><small>Email</small>rht.kr16@gmail.com</span></a>
                        <a className="contact-detail" href="https://www.linkedin.com/in/rht-kr16/" target="_blank" rel="noopener noreferrer"><LinkedInIcon size={18} /><span><small>LinkedIn</small>linkedin.com/in/rht-kr16</span></a>
                        <div className="contact-detail"><MapPin size={18} /><span>Bangalore, India</span></div>
                        <div className="contact-availability"><i /> Available for opportunities</div>
                    </div>
                    <form className="contact-form" onSubmit={submit}>
                        <div className="field-row">
                            <input required autoComplete="name" name="name" aria-label="Your name" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                            <input required autoComplete="email" type="email" name="email" aria-label="Email address" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                        </div>
                        <input name="subject" aria-label="Subject" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                        <textarea required name="message" aria-label="Tell me about your project" placeholder="Tell me about your project" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                        {status.text && (
                            <div className={`form-status ${status.type}`} role="status">
                                {status.text}
                                {status.mailto && <>{" "}<a href={status.mailto}>Email me directly.</a></>}
                            </div>
                        )}
                        <button className="button primary contact-submit" type="submit" disabled={loading}>
                            {loading ? "Sending..." : "Send Message"} <Send size={16} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;








