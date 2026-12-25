import { useEffect, useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { apiRequest } from "../../services/api";
import LinkedInIcon from "../LinkedInIcon";

const emptyForm = { name: "", email: "", subject: "", message: "" };
const CONTACT_EMAIL = "rht.kr16@gmail.com";

const gmailComposeLink = ({ subject = "Portfolio inquiry", body = "" } = {}) => {
    const url = new URL("https://mail.google.com/mail/");
    url.searchParams.set("view", "cm");
    url.searchParams.set("fs", "1");
    url.searchParams.set("to", CONTACT_EMAIL);
    url.searchParams.set("su", subject);
    url.searchParams.set("body", body);
    return url.toString();
};

const readProjectDraft = () => {
    try {
        return {
            subject: window.sessionStorage.getItem("portfolioContactSubject") || "",
            message: window.sessionStorage.getItem("portfolioContactMessage") || "",
        };
    } catch {
        return { subject: "", message: "" };
    }
};

const ContactSection = () => {
    const [form, setForm] = useState(() => ({ ...emptyForm, ...readProjectDraft() }));
    const [status, setStatus] = useState({ type: "", text: "", mailto: "" });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        try {
            window.sessionStorage.removeItem("portfolioContactSubject");
            window.sessionStorage.removeItem("portfolioContactMessage");
        } catch {
            // The form still works when browser storage is unavailable.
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

    const updateField = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        if (status.text) setStatus({ type: "", text: "", mailto: "" });
    };

    const submit = async (event) => {
        event.preventDefault();
        if (loading) return;

        setLoading(true);
        setStatus({ type: "", text: "", mailto: "" });
        const directEmail = gmailComposeLink({
            subject: form.subject || "Portfolio inquiry",
            body: `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
        });

        try {
            const result = await apiRequest("/api/contact", {
                method: "POST",
                body: JSON.stringify({
                    name: form.name.trim(),
                    email: form.email.trim(),
                    subject: form.subject.trim(),
                    message: form.message.trim(),
                }),
            });

            const emailSent = result.emailSent === true;
            setStatus({
                type: emailSent ? "success" : "warning",
                text: emailSent
                    ? "Thanks! Your message has been sent."
                    : result.emailStatus === "failed"
                        ? "Your message was saved, but email delivery failed. It has not reached the inbox yet. Please use the direct email link below."
                        : "Your message was saved, but email delivery is not configured. It has not reached the inbox yet. Please use the direct email link below.",
                mailto: emailSent ? "" : directEmail,
            });
            if (emailSent) setForm(emptyForm);
        } catch (error) {
            setStatus({
                type: error.status === 429 ? "warning" : "error",
                text: error.status === 429
                    ? "The contact form is temporarily rate limited. This message was not saved or emailed. Please wait a few minutes, or open Gmail to send it."
                    : error instanceof TypeError
                        ? "The contact service is unavailable right now. Please try email instead."
                        : error.message || "Your message could not be sent. Please try again.",
                mailto: directEmail,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="section" id="contact" aria-labelledby="contact-title">
            <div className="container contact-container">
                <div className="section-heading contact-section-heading">
                    <span className="eyebrow">Get in touch</span>
                    <h2 className="contact-heading-title" id="contact-title">Contact</h2>
                    <p className="contact-heading-summary">Have a project or opportunity? Send a message and I’ll get back to you.</p>
                </div>

                <div className="contact-grid">
                    <div className="contact-details">
                        <a className="contact-detail" href={gmailComposeLink()} target="_blank" rel="noopener noreferrer">
                            <Mail size={18} aria-hidden="true" />
                            <span><small>Email</small>{CONTACT_EMAIL}</span>
                        </a>
                        <a className="contact-detail" href="https://www.linkedin.com/in/rht-kr16/" target="_blank" rel="noopener noreferrer">
                            <LinkedInIcon size={18} />
                            <span><small>LinkedIn</small>linkedin.com/in/rht-kr16</span>
                        </a>
                        <div className="contact-detail">
                            <MapPin size={18} aria-hidden="true" />
                            <span><small>Location</small>Bangalore, India</span>
                        </div>
                        <div className="contact-availability"><i /> Available for opportunities</div>
                    </div>

                    <form className="contact-form" onSubmit={submit}>
                        <div className="field-row">
                            <label>
                                <span>Your name</span>
                                <input required maxLength={100} autoComplete="name" name="name" placeholder="Your name" value={form.name} onChange={updateField} />
                            </label>
                            <label>
                                <span>Email address</span>
                                <input required maxLength={254} autoComplete="email" type="email" name="email" placeholder="you@example.com" value={form.email} onChange={updateField} />
                            </label>
                        </div>
                        <label>
                            <span>Subject <small>(optional)</small></span>
                            <input maxLength={150} name="subject" placeholder="What would you like to discuss?" value={form.subject} onChange={updateField} />
                        </label>
                        <label>
                            <span>Message</span>
                            <textarea required maxLength={5000} name="message" placeholder="Tell me about your project or opportunity..." value={form.message} onChange={updateField} />
                        </label>

                        {status.text && (
                            <div className={`form-status ${status.type}`} role={status.type === "error" ? "alert" : "status"}>
                                {status.text}{status.mailto && <> <a href={status.mailto} target="_blank" rel="noopener noreferrer">Open Gmail to send it.</a></>}
                            </div>
                        )}

                        <button className="button primary contact-submit" type="submit" disabled={loading}>
                            {loading ? "Sending…" : "Send message"}
                            <Send size={16} aria-hidden="true" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
