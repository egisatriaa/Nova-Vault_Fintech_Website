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
                scrolled ? 'nova-glass-strong' : 'bg-transparent'
            }`}
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <div className="nova-container flex items-center justify-between h-20 md:h-24 px-6 lg:px-8">
                <a
                    href="#"
                    className="font-display text-3xl md:text-4xl font-bold nova-gradient-text tracking-tight"
                >
                    NovaVault
                </a>

                {/* Desktop nav */}
                <div className="hidden md:flex items-center gap-10 lg:gap-14">
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="text-base lg:text-lg font-body text-muted-foreground hover:text-foreground transition-all hover:-translate-y-0.5"
                        >
                            {link}
                        </a>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                    <Link
                        href="/login"
                        className="text-base lg:text-lg font-body text-muted-foreground hover:text-foreground transition-colors font-medium"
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

                {/* Mobile toggle */}
                <button
                    className="md:hidden text-foreground"
                    onClick={() => setMobileOpen(!mobileOpen)}
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <motion.div
                    className="md:hidden nova-glass-strong px-6 pb-6"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link}
                            href={`#${link.toLowerCase()}`}
                            className="block py-3 text-sm font-body text-muted-foreground hover:text-foreground"
                            onClick={() => setMobileOpen(false)}
                        >
                            {link}
                        </a>
                    ))}
                    <div className="flex gap-4 items-center mt-4">
                        <Link
                            href="/login"
                            className="text-sm font-body text-muted-foreground font-medium"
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
