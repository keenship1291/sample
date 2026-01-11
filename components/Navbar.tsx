'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-black/70 backdrop-blur-xl border-b border-white/10'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                            <span className="text-black font-bold text-xl">N</span>
                        </div>
                        <span className="text-xl font-semibold tracking-wide text-white">
                            Neeraj <span className="text-amber-400">Enterprises</span>
                        </span>
                    </motion.div>

                    {/* Navigation Links - Hidden on mobile */}
                    <div className="hidden md:flex items-center gap-8">
                        <button
                            onClick={() => scrollToSection('collection')}
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Collection
                        </button>
                        <button
                            onClick={() => scrollToSection('about')}
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            About
                        </button>
                        <button
                            onClick={() => scrollToSection('contact')}
                            className="text-sm text-white/70 hover:text-white transition-colors"
                        >
                            Contact
                        </button>
                    </div>

                    {/* CTA Button */}
                    <motion.a
                        href="https://wa.me/919876543210?text=Hi!%20I'm%20interested%20in%20your%20saree%20collection."
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="glow-button px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 
                       text-black font-semibold rounded-full text-sm
                       hover:from-amber-400 hover:to-amber-500 transition-all duration-300
                       shadow-lg shadow-amber-500/25"
                    >
                        Order Now
                    </motion.a>
                </div>
            </div>
        </motion.nav>
    );
}
