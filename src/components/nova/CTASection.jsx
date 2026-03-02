import { motion } from 'framer-motion';
import Link from 'next/link';

const CTASection = () => (
    <section className="nova-section relative overflow-hidden">
        {/* Radial glow bg */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[600px] h-[600px] rounded-full bg-primary/8 blur-[150px]" />
        </div>

        <div className="nova-container relative z-10 text-center">
            <motion.h2
                className="font-display text-3xl md:text-5xl font-bold mb-6"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Experience a Production-Ready{' '}
                <span className="nova-gradient-text">Digital Wallet.</span>
            </motion.h2>
            <motion.p
                className="font-body text-muted-foreground max-w-lg mx-auto mb-10"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
            >
                Built with transactional integrity, secured by design, ready for
                deployment.
            </motion.p>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
            >
                <Link
                    href="/login"
                    className="nova-gradient text-primary-foreground font-body font-semibold px-10 py-4 rounded-xl text-lg hover:opacity-90 transition-all hover:shadow-[0_0_40px_-5px_hsl(var(--nova-violet)/0.5)] inline-block"
                >
                    Launch the Platform
                </Link>
            </motion.div>
        </div>
    </section>
);

export default CTASection;
