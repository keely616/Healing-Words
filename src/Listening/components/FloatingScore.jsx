import { motion, useReducedMotion } from "motion/react";

const FLOAT_SECONDS = 1.5;

// Each number drifts up off the photo, grows a little and fades out.
function FloatingScore({ floats, onDone }) {
    const reduceMotion = useReducedMotion();
    return (
        <div className="mono floating-score" aria-live="polite">
            {floats.map((float) => (
                <motion.span
                    key={float.id}
                    className={`score-${float.tone}`}
                    initial={{ opacity: 0, x: float.shift }}
                    animate={{
                        opacity: [0, 1, 1, 0],
                        x: float.shift,
                        ...(reduceMotion ? {} : { y: [0, -30, -80, -130], scale: [0.8, 1.1, 1.2, 1.25] }),
                    }}
                    transition={{ duration: FLOAT_SECONDS, delay: float.delay, times: [0, 0.15, 0.6, 1], ease: "easeOut" }}
                    onAnimationComplete={() => onDone(float.id)}
                >
                    {float.text}
                </motion.span>
            ))}
        </div>
    );
}

export default FloatingScore;
