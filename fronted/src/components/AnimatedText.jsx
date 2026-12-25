import { motion, useReducedMotion } from "framer-motion";

const AnimatedText = ({ as = "p", children, className = "", id }) => {
    const prefersReducedMotion = useReducedMotion();
    const text = (Array.isArray(children) ? children.join(" ") : String(children))
        .replace(/\s+/g, " ")
        .trim();
    const words = text.split(/\s+/);
    const isHeading = as === "h1" || as === "h2";
    const MotionTag = motion[as] || motion.p;
    const characterVariants = {
        hidden: {
            opacity: 0,
            y: 18,
            rotateX: 78,
            z: -16,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            filter: "blur(0px)",
            transition: { duration: 0.42, ease: [0.22, 0.75, 0.2, 1] },
        },
    };
    const wordVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.024 } },
    };

    return (
        <MotionTag
            id={id}
            className={`animated-text${isHeading ? " animated-text--heading" : ""} ${className}`.trim()}
            // Keep copy visible before its viewport animation runs. This avoids sections
            // appearing blank if a scroll observer starts late or misses an initial entry.
            initial={false}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.45 }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: isHeading ? 0.065 : 0.035,
                        delayChildren: 0.04,
                    },
                },
            }}
        >
            <span className="animated-text__visual">
                {isHeading
                    ? words.map((word, index) => (
                        <span key={`${word}-${index}`}>
                            <motion.span className="animated-text__glyph-word" variants={wordVariants}>
                                {Array.from(word).map((character, characterIndex) => (
                                    <motion.span
                                        className="animated-text__character"
                                        key={`${character}-${characterIndex}`}
                                        variants={characterVariants}
                                    >
                                        {character}
                                    </motion.span>
                                ))}
                            </motion.span>
                            {index < words.length - 1 ? " " : ""}
                        </span>
                    ))
                    : words.map((word, index) => (
                        <span key={`${word}-${index}`}>
                            <motion.span className="animated-text__word" variants={characterVariants}>{word}</motion.span>
                            {index < words.length - 1 ? " " : ""}
                        </span>
                    ))}
            </span>
        </MotionTag>
    );
};

export default AnimatedText;
