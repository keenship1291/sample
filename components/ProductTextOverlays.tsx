'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { TextSection } from '@/data/products';

interface ProductTextOverlaysProps {
    textSections: TextSection[];
}

export default function ProductTextOverlays({ textSections }: ProductTextOverlaysProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Define scroll ranges for each text section
    const ranges = [
        { start: 0.05, peak: 0.15, end: 0.25 },
        { start: 0.28, peak: 0.38, end: 0.48 },
        { start: 0.51, peak: 0.61, end: 0.71 },
        { start: 0.74, peak: 0.84, end: 0.94 },
    ];

    return (
        <div ref={containerRef} className="absolute inset-0 h-[200vh] pointer-events-none">
            {textSections.map((section, index) => (
                <TextOverlay
                    key={index}
                    section={section}
                    scrollProgress={scrollYProgress}
                    range={ranges[index] || ranges[0]}
                    index={index}
                />
            ))}
        </div>
    );
}

interface TextOverlayProps {
    section: TextSection;
    scrollProgress: ReturnType<typeof useScroll>['scrollYProgress'];
    range: { start: number; peak: number; end: number };
    index: number;
}

function TextOverlay({ section, scrollProgress, range, index }: TextOverlayProps) {
    // Opacity: fade in from start to peak, fade out from peak to end
    const opacity = useTransform(
        scrollProgress,
        [range.start, range.peak, range.end],
        [0, 1, 0]
    );

    // Y position: slide up as it appears
    const y = useTransform(
        scrollProgress,
        [range.start, range.peak, range.end],
        [50, 0, -50]
    );

    // Scale: subtle zoom effect
    const scale = useTransform(
        scrollProgress,
        [range.start, range.peak, range.end],
        [0.95, 1, 0.95]
    );

    // Alternate positions for visual variety
    const positions = [
        'left-1/2 -translate-x-1/2 text-center',  // Center
        'left-8 md:left-16 text-left',             // Left
        'right-8 md:right-16 left-auto text-right', // Right
        'left-1/2 -translate-x-1/2 text-center',  // Center
    ];

    return (
        <motion.div
            style={{ opacity, y, scale }}
            className={`fixed top-1/2 -translate-y-1/2 z-10 max-w-xl px-4 md:px-0 ${positions[index % 4]}`}
        >
            {/* Background blur for readability */}
            <div className="absolute inset-0 -m-8 bg-black/30 backdrop-blur-sm rounded-3xl -z-10" />

            <motion.h2
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
            >
                {section.title}
            </motion.h2>

            <motion.p
                className="text-lg md:text-xl text-white/80 leading-relaxed"
            >
                {section.description}
            </motion.p>

            {/* Decorative line */}
            <motion.div
                className="mt-6 h-1 bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
                style={{
                    width: useTransform(
                        scrollProgress,
                        [range.start, range.peak, range.end],
                        ['0%', '100%', '0%']
                    ),
                }}
            />
        </motion.div>
    );
}
