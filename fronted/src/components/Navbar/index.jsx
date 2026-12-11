import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/themeContext";
import { Moon, Sun, Menu, X, Orbit, Search } from "lucide-react";
import GithubIcon from "../GithubIcon";
import LinkedInIcon from "../LinkedInIcon";
import SoundControl from "../SoundControl";

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const updateNavbar = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", updateNavbar);
        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (visible) setActiveSection(visible.target.id);
        }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.25, 0.5] });
        const sections = ["hero", "about", "skills", "projects", "github", "experience", "services", "contact"]
            .map((id) => document.getElementById(id))
            .filter(Boolean);
        sections.forEach((section) => observer.observe(section));

        return () => {
            window.removeEventListener("scroll", updateNavbar);
            observer.disconnect();
        };
    }, []);

    const navLinks = [
        { label: "Home", target: "hero" },
        { label: "About", target: "about" },
        { label: "Skills", target: "skills" },
        { label: "Projects", target: "projects" },
        { label: "GitHub", target: "github" },
        { label: "Experience", target: "experience" },
        { label: "Services", target: "services" },
        { label: "Contact", target: "contact" },
    ];

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="container nav-inner">
                <Link className="brand" to="/" aria-label="Rohit Kumar developer portfolio">ROHIT<span>.DEV</span></Link>
                <div className={`nav-links ${menuOpen ? "open" : ""}`} id="primary-navigation">
                    {navLinks.map(({ label, target }) => (
                        <a
                            key={label}
                            href={`#${target}`}
                            className={activeSection === target ? "active" : ""}
                            aria-current={activeSection === target ? "location" : undefined}
                            onClick={() => setMenuOpen(false)}
                        >
                            {label}
                        </a>
                    ))}
                </div>
                <div className="nav-actions">
                    <button
                        className="icon-button command-palette-trigger"
                        type="button"
                        aria-label="Open command palette"
                        title="Search sections (Ctrl/Command + K)"
                        onClick={() => window.dispatchEvent(new CustomEvent("portfolio-open-command-palette"))}
                    >
                        <Search size={19} />
                    </button>
                    <a className="icon-button" href="https://github.com/rht-kr" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                        <GithubIcon size={20} />
                    </a>
                    <a className="icon-button" href="https://www.linkedin.com/in/rht-kr16/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                        <LinkedInIcon size={20} />
                    </a>
                    <SoundControl />
                    <button
                        className="icon-button"
                        onClick={() => {
                            if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                                document.startViewTransition(toggleTheme);
                            } else {
                                toggleTheme();
                            }
                        }}
                        aria-label={`Switch to ${theme === "dark" ? "light" : theme === "light" ? "cosmic" : "dark"} theme`}
                        title={`Switch to ${theme === "dark" ? "light" : theme === "light" ? "cosmic" : "dark"} theme`}
                    >
                        {theme === "dark" ? <Sun size={20} /> : theme === "light" ? <Orbit size={20} /> : <Moon size={20} />}
                    </button>
                    <button
                        className={`menu-button${menuOpen ? " is-open" : ""}`}
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={menuOpen}
                        aria-controls="primary-navigation"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;