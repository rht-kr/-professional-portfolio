import { useEffect } from "react";

const MagneticInteraction = () => {
    useEffect(() => {
        if (
            !window.matchMedia("(pointer: fine)").matches
            || window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) return undefined;

        let pointerFrame = 0;
        let measureFrame = 0;
        let pointer = null;
        let targets = [];
        let activeTarget = null;

        const clearTarget = (target) => {
            if (!target) return;
            target.style.setProperty("--magnetic-x", "0px");
            target.style.setProperty("--magnetic-y", "0px");
            target.style.setProperty("--magnetic-rotate", "0deg");
            target.style.setProperty("--magnetic-tilt-x", "0deg");
            target.style.setProperty("--magnetic-tilt-y", "0deg");
        };

        const measureTargets = () => {
            targets = Array.from(document.querySelectorAll("a[href], button:not(:disabled)"))
                .map((element) => ({ element, bounds: element.getBoundingClientRect() }));
        };

        const scheduleMeasure = () => {
            if (measureFrame) return;
            measureFrame = window.requestAnimationFrame(() => {
                measureFrame = 0;
                measureTargets();
            });
        };

        const applyMagnetism = () => {
            pointerFrame = 0;
            if (!pointer) return;

            let nearest = null;
            let nearestDistance = 92;
            let nearestOffset = { x: 0, y: 0 };

            for (const { element, bounds } of targets) {
                if (!element.isConnected || bounds.width === 0 || bounds.height === 0) continue;
                const closestX = Math.max(bounds.left, Math.min(pointer.x, bounds.right));
                const closestY = Math.max(bounds.top, Math.min(pointer.y, bounds.bottom));
                const distanceX = pointer.x - closestX;
                const distanceY = pointer.y - closestY;
                const distance = Math.hypot(distanceX, distanceY);

                if (distance >= nearestDistance) continue;
                nearest = element;
                nearestDistance = distance;
                nearestOffset = {
                    x: pointer.x - (bounds.left + bounds.width / 2),
                    y: pointer.y - (bounds.top + bounds.height / 2),
                };
            }

            if (nearest !== activeTarget) {
                clearTarget(activeTarget);
                activeTarget = nearest;
            }

            if (!nearest) return;
            const strength = 1 - nearestDistance / 92;
            const x = Math.max(-8, Math.min(8, nearestOffset.x * 0.16 * strength));
            const y = Math.max(-7, Math.min(7, nearestOffset.y * 0.16 * strength));
            nearest.style.setProperty("--magnetic-x", `${x.toFixed(2)}px`);
            nearest.style.setProperty("--magnetic-y", `${y.toFixed(2)}px`);
            nearest.style.setProperty("--magnetic-rotate", `${(x * 0.12).toFixed(2)}deg`);
            nearest.style.setProperty("--magnetic-tilt-x", `${Math.max(-5, Math.min(5, -nearestOffset.y * 0.08 * strength)).toFixed(2)}deg`);
            nearest.style.setProperty("--magnetic-tilt-y", `${Math.max(-5, Math.min(5, nearestOffset.x * 0.08 * strength)).toFixed(2)}deg`);
        };

        const handlePointerMove = (event) => {
            if (event.pointerType === "touch") return;
            pointer = { x: event.clientX, y: event.clientY };
            if (!pointerFrame) pointerFrame = window.requestAnimationFrame(applyMagnetism);
        };

        const handlePointerDown = (event) => {
            const target = event.target instanceof Element
                ? event.target.closest(".button, .icon-button, .menu-button")
                : null;
            if (!target || target.disabled) return;

            const bounds = target.getBoundingClientRect();
            const ripple = document.createElement("span");
            ripple.className = "button-ripple";
            ripple.style.setProperty("--ripple-x", `${event.clientX - bounds.left}px`);
            ripple.style.setProperty("--ripple-y", `${event.clientY - bounds.top}px`);
            ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
            target.append(ripple);
            window.setTimeout(() => ripple.remove(), 750);
        };

        const clearActiveTarget = () => {
            pointer = null;
            clearTarget(activeTarget);
            activeTarget = null;
        };

        measureTargets();
        const observer = new MutationObserver(scheduleMeasure);
        observer.observe(document.querySelector(".portfolio-page") || document.body, {
            childList: true,
            subtree: true,
        });
        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        document.addEventListener("pointerdown", handlePointerDown, true);
        window.addEventListener("resize", scheduleMeasure, { passive: true });
        window.addEventListener("scroll", scheduleMeasure, { passive: true });
        document.addEventListener("pointerleave", clearActiveTarget);

        return () => {
            observer.disconnect();
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerdown", handlePointerDown, true);
            window.removeEventListener("resize", scheduleMeasure);
            window.removeEventListener("scroll", scheduleMeasure);
            document.removeEventListener("pointerleave", clearActiveTarget);
            window.cancelAnimationFrame(pointerFrame);
            window.cancelAnimationFrame(measureFrame);
            clearTarget(activeTarget);
        };
    }, []);

    return null;
};

export default MagneticInteraction;
