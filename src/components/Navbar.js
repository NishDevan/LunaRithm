// src/components/Navbar.js
"use client";

import { useState, useEffect } from "react";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Efek memicu setelah di-scroll 20px agar tidak terlalu sensitif
            if (window.scrollY > 20) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        // Wrapper Luar: Mengatur posisi fixed dan memberikan jarak (padding-top) saat di-scroll
        <div className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-out w-full ${
            isScrolled ? 'pt-4 px-4 md:px-8' : 'pt-0 px-0'
        }`}>
            
            {/* Container Dalam: Mengatur background, lebar, dan lengkungan (border-radius) */}
            <nav className={`w-full flex items-center justify-between transition-all duration-500 ease-out overflow-hidden ${
                isScrolled 
                    ? 'max-w-5xl bg-midnight-blue/90 backdrop-blur-md rounded-full shadow-2xl border border-periwinkle/20 py-3 px-6 md:px-8' 
                    : 'max-w-full bg-midnight-blue py-5 px-6 md:px-12 border-transparent rounded-none shadow-none'
            }`}>
                
                {/* Tempat Logo */}
                <div className="flex items-center gap-2">
                    <svg className={`text-periwinkle transition-all duration-500 ${isScrolled ? 'h-6 w-6' : 'h-8 w-8'}`} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="6"/>
                        <path d="M50 15 A 35 35 0 0 0 15 50 M 50 15 L 50 50 L 15 50" stroke="currentColor" strokeWidth="6" fill="currentColor"/>
                    </svg>
                    <span className={`font-bold transition-all duration-500 text-white ${isScrolled ? 'text-xl' : 'text-2xl'}`}>
                        LunaRithm
                    </span>
                </div>

                {/* Tab-tab Menu dengan Target ID */}
                <div className="hidden md:flex items-center gap-8 text-sm text-white">
                    {[
                        { name: 'About', href: '#about' }, 
                        { name: 'Services', href: '#services' }, 
                        { name: 'Portfolio', href: '#portfolio' },
                        { name: 'Contact', href: '#contact' }
                    ].map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href} 
                            className="relative group text-white/80 hover:text-white font-medium tracking-wide transition-colors duration-300 py-1"
                        >
                            {link.name}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-periwinkle transition-all duration-300 group-hover:w-full rounded-full"></span>
                        </a>
                    ))}
                </div>

                {/* Tombol Mobile Menu */}
                <button className="md:hidden text-white hover:text-periwinkle transition-colors">Menu</button>
            </nav>
        </div>
    );
};

export default Navbar;