import { useEffect, useRef, useState } from "react";
import { ArrowUp, Search, X } from "lucide-react";

const commands = [
    { label: "Go to Home", target: "hero", keywords: "home hero" },
    { label: "Go to About", target: "about", keywords: "about profile" },
    { label: "Explore Skills", target: "skills", keywords: "skills tools technology" },
    { label: "Browse Projects", target: "projects", keywords: "projects work portfolio" },
    { label: "View GitHub Activity", target: "github", keywords: "github repositories" },
    { label: "View Education", target: "experience", keywords: "experience education journey" },
    { label: "Explore Services", target: "services", keywords: "services development" },
    { label: "Contact Rohit", target: "contact", keywords: "contact email hire" },
];

const GlobalUtilities = () => {
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [query, setQuery] = useState("");
    const dialogRef = useRef(null);
    const searchRef = useRef(null);
    const progressRef = useRef(null);

    useEffect(() => {
        let frame = 0;
        const updateProgress = () => {
            frame = 0;
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
            progressRef.current?.style.setProperty("--scroll-progress", String(progress));
            progressRef.current?.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
            setShowBackToTop(window.scrollY > 560);
        };
        const scheduleUpdate = () => {
            if (!frame) frame = window.requestAnimationFrame(updateProgress);
        };

        scheduleUpdate();
        window.addEventListener("scroll", scheduleUpdate, { passive: true });
        window.addEventListener("resize", scheduleUpdate, { passive: true });
        return () => {
            window.removeEventListener("scroll", scheduleUpdate);
            window.removeEventListener("resize", scheduleUpdate);
            window.cancelAnimationFrame(frame);
        };
    }, []);

    useEffect(() => {
        const dialog = dialogRef.current;
        const openPalette = () => {
            if (dialog && !dialog.open) {
                setQuery("");
                dialog.showModal();
                window.requestAnimationFrame(() => searchRef.current?.focus());
            }
        };
        const handleKeyDown = (event) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                openPalette();
            }
        };
        const handlePaletteRequest = () => openPalette();

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("portfolio-open-command-palette", handlePaletteRequest);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("portfolio-open-command-palette", handlePaletteRequest);
        };
    }, []);

    const filteredCommands = commands.filter((command) => (
        `${command.label} ${command.keywords}`.toLowerCase().includes(query.trim().toLowerCase())
    ));

    const goToSection = (target) => {
        dialogRef.current?.close();
        document.getElementById(target)?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start",
        });
    };

    return (
        <>
            <div className="scroll-progress" ref={progressRef} role="progressbar" aria-label="Page scroll progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" />
            {showBackToTop && (
                <button className="back-to-top icon-button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">
                    <ArrowUp size={19} />
                </button>
            )}
            <dialog
                className="command-palette"
                ref={dialogRef}
                aria-label="Command palette"
                onClose={() => setQuery("")}
                onClick={(event) => {
                    if (event.target === event.currentTarget) dialogRef.current?.close();
                }}
            >
                <div className="command-palette__search">
                    <Search size={18} aria-hidden="true" />
                    <input
                        ref={searchRef}
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Where would you like to go?"
                        aria-label="Search portfolio commands"
                    />
                    <button className="icon-button" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close command palette">
                        <X size={17} />
                    </button>
                </div>
                <ul>
                    {filteredCommands.map((command) => (
                        <li key={command.target}>
                            <button type="button" onClick={() => goToSection(command.target)}>
                                <span>{command.label}</span>
                                <kbd>Enter</kbd>
                            </button>
                        </li>
                    ))}
                    {filteredCommands.length === 0 && <li className="command-palette__empty">No matching sections.</li>}
                </ul>
                <div className="command-palette__hint"><kbd>Esc</kbd> to close <span>·</span> <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd> to search</div>
            </dialog>
        </>
    );
};

export default GlobalUtilities;
