import { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const trailRefs = useRef([]);

    useEffect(() => {
        const supportsHover = window.matchMedia("(pointer: fine)").matches;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!supportsHover || prefersReducedMotion || !cursorRef.current) return undefined;

        document.body.classList.add("custom-cursor-active");
        const nodes = [cursorRef.current, ...trailRefs.current].filter(Boolean);
        const moveX = nodes.map((node, index) => gsap.quickTo(node, "x", {
            duration: 0.13 + index * 0.075,
            ease: "power3.out",
        }));
        const moveY = nodes.map((node, index) => gsap.quickTo(node, "y", {
            duration: 0.13 + index * 0.075,
            ease: "power3.out",
        }));
        gsap.set(nodes, { xPercent: -50, yPercent: -50 });

        const onMove = (event) => {
            nodes.forEach((_, index) => {
                moveX[index](event.clientX);
                moveY[index](event.clientY);
            });
        };
        const onPointerOver = (event) => {
            const target = event.target instanceof Element ? event.target : null;
            const isInteractive = Boolean(target?.closest("a, button, input, textarea, select, [role='button']"));
            gsap.to(cursorRef.current, { scale: isInteractive ? 1.65 : 1, duration: 0.2, ease: "power2.out" });
        };

        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerover", onPointerOver, { passive: true });
        return () => {
            window.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerover", onPointerOver);
            document.body.classList.remove("custom-cursor-active");
            gsap.killTweensOf(nodes);
        };
    }, []);

    return (
        <div className="cursor-trail" aria-hidden="true">
            {[0, 1, 2].map((index) => (
                <span
                    className={`cursor-trail-dot cursor-trail-dot--${index + 1}`}
                    ref={(node) => { trailRefs.current[index] = node; }}
                    key={index}
                />
            ))}
            <span className="custom-cursor" ref={cursorRef} />
        </div>
    );
};

export default CustomCursor;
