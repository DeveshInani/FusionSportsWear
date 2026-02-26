import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export const SectionWrapper = ({ children, className, id }) => {
    const { ref, inView, entry } = useInView({
        threshold: 0.1, // Trigger when 10% is visible
        rootMargin: "-10% 0px -10% 0px", // Trigger slightly inside the viewport
    });

    // Calculate if the section has been scrolled past (is above the viewport)
    const isScrolledPast = entry && entry.boundingClientRect.top < 0 && !inView;

    return (
        <section
            ref={ref}
            id={id}
            className={cn(
                'transition-all duration-700 ease-in-out',
                isScrolledPast ? 'blur-md opacity-40 scale-[0.98]' : 'blur-0 opacity-100 scale-100',
                className
            )}
        >
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                {children}
            </motion.div>
        </section>
    );
};
