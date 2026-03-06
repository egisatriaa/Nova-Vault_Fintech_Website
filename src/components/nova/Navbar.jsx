import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = ['Features', 'Security', 'Architecture', 'Integration'];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-background/80 backdrop-blur-md'
                    : 'bg-transparent'
            }`}
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            {/* Main Navbar */}
            <div className="nova-container flex items-center justify-between h-20 md:h-24 px-6 lg:px-8">
                {/* Logo */}
                <a
                    href="#"
                    className="font-display text-3xl md:text-4xl font-bold nova-gradient-text tracking-tight"
                >
                    NovaVault
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-4 lg:gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="relative cursor-pointer text-base lg:text-lg font-body text-muted-foreground transition-all duration-300 px-4 py-2 rounded-xl hover:text-white hover:bg-blue-900/80 hover:-translate-y-0.5"
                        >
                            {link}
                        </a>
                    ))}
                </div>

                {/* Desktop Auth Buttons */}
                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                    <Link
                        href="/login"
                        className="text-base lg:text-lg font-body text-muted-foreground transition-all hover:text-white hover:bg-blue-900/80 hover:-translate-y-0.5 font-medium px-4 py-2 rounded-xl"
                    >
                        Login
                    </Link>

                    <Link
                        href="/signup"
                        className="nova-gradient text-primary-foreground text-base lg:text-lg font-body font-semibold px-7 py-3 rounded-xl hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-md"
                    >
                        Sign Up
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-foreground"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Divider (NOT full width) */}
            {scrolled && (
                <div className="px-6 lg:px-8">
                    <div className="h-px w-full bg-border/20"></div>
                </div>
            )}

            {/* Mobile Menu */}
            {mobileOpen && (
                <motion.div
                    className="md:hidden bg-background/95 backdrop-blur-xl px-6 pb-6"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="block cursor-pointer py-3 px-4 mb-1 text-sm font-body text-muted-foreground transition-all duration-200 hover:text-white hover:bg-blue-900/80 rounded-xl"
                            onClick={() => setMobileOpen(false)}
                        >
                            {link}
                        </a>
                    ))}

                    <div className="flex gap-4 items-center mt-4">
                        <Link
                            href="/login"
                            className="text-sm font-body text-muted-foreground font-medium px-4 py-2 rounded-xl w-full text-center hover:bg-blue-900/80 hover:text-white transition-all"
                        >
                            Login
                        </Link>

                        <Link
                            href="/signup"
                            className="nova-gradient text-primary-foreground text-sm font-body font-medium px-5 py-2 rounded-lg shadow-sm"
                        >
                            Sign Up
                        </Link>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
