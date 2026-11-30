import { useState, useEffect, useRef } from "react";

/**
 * Counts a number smoothly from 0 to endValue using requestAnimationFrame.
 */
export function useCountUp(endValue, duration = 1200) {
    const [count, setCount] = useState(0);
    const target = Number(endValue) || 0;

    useEffect(() => {
        let startTime = null;
        let animationFrame;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // Ease-out cubic formula
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(easeOutProgress * target));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(step);
            }
        }

        animationFrame = requestAnimationFrame(step);

        return () => cancelAnimationFrame(animationFrame);
    }, [target, duration]);

    return count;
}

/**
 * Triggers an entrance animation once when an element enters the viewport.
 */
export function useScrollReveal(threshold = 0.15) {
    const domRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );

        const current = domRef.current;
        if (current) observer.observe(current);

        return () => {
            if (current) observer.unobserve(current);
        };
    }, [threshold]);

    return domRef;
}
