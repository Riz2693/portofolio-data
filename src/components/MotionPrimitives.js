"use client";

import { motion, useScroll, useSpring } from "motion/react";

export const EASE_OUT_EXPO = [ 0.22, 1, 0.36, 1 ];
export const CARD_SPRING = { type: "spring", stiffness: 300, damping: 25 };

export function ScrollProgressBar ()
{
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring( scrollYProgress, {
        stiffness: 240,
        damping: 32,
        restDelta: 0.001,
    } );

    return (
        <motion.div
            aria-hidden="true"
            style={ { scaleX } }
            className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-blue-600 dark:bg-blue-400 print:hidden"
        />
    );
}

export function FadeInView ( { children, delay = 0, className = "" } )
{
    return (
        <motion.div
            initial={ { opacity: 0, y: 18 } }
            whileInView={ { opacity: 1, y: 0 } }
            viewport={ { once: true, amount: 0.15 } }
            transition={ { duration: 0.48, delay, ease: EASE_OUT_EXPO } }
            className={ className }
        >
            { children }
        </motion.div>
    );
}

export function InteractiveCard ( { children, className = "" } )
{
    return (
        <motion.div
            whileHover={ { y: -4 } }
            whileTap={ { scale: 0.99 } }
            transition={ CARD_SPRING }
            className={ className }
        >
            { children }
        </motion.div>
    );
}
