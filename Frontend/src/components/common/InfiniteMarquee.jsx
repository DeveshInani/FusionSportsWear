import React from 'react';
import { motion } from 'framer-motion';

export const InfiniteMarquee = ({ items, speed = 30, direction = 'left', children }) => {
    return (
        <div className="flex overflow-hidden group py-10 select-none">
            <motion.div
                animate={{
                    x: direction === 'left' ? [0, -1035] : [-1035, 0]
                }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="flex flex-nowrap gap-8"
            >
                {items.map((item, i) => (
                    <div key={i}>{children(item)}</div>
                ))}
                {items.map((item, i) => (
                    <div key={`dup-${i}`}>{children(item)}</div>
                ))}
            </motion.div>
        </div>
    );
};
