import { motion } from 'framer-motion';
import Link from 'next/link';
import SplashCursor from '../SplashCursor';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden">
            {/* SplashCursor React Bits Animation */}
            <SplashCursor
                SIM_RESOLUTION={96}
                DYE_RESOLUTION={1440}
                DENSITY_DISSIPATION={3}
                VELOCITY_DISSIPATION={2}
                PRESSURE={0.1}
                CURL={3}
                SPLAT_RADIUS={0.2}
                SPLAT_FORCE={6000}
                COLOR_UPDATE_SPEED={10}
            />

            {/* Spline 3D Background dengan Filter CSS untuk mengubah warna & visibilitas */}
            <div className="absolute inset-0 z-0 bg-background/50">
                <div className="absolute inset-0 mix-blend-screen">
                    <iframe
                        src="https://my.spline.design/prismcoin-CVlkWtkkKhejxgmBlu6321tp/"
                        frameBorder="0"
                        width="100%"
                        height="100%"
                        className="absolute inset-0 w-full h-full opacity-100 contrast-125 saturate-[1.5] brightness-150 hue-rotate-[45deg]"
                        title="3D Background"
                    />
                </div>

                {/* Overlay warna ungu/biru tambahan untuk highlight */}
                <div className="absolute inset-0 bg-indigo-500/10 mix-blend-color-dodge pointer-events-none" />

                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background pointer-events-none" />
            </div>

            {/* Floating glow orbs */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-[100px] animate-float" />
            <div
                className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-secondary/10 blur-[120px] animate-float"
                style={{ animationDelay: '2s' }}
            />

            <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 pt-40 lg:pt-48 pb-20 flex flex-col justify-center min-h-[calc(100vh-4rem)] relative z-10">
                <div className="w-full max-w-4xl lg:max-w-5xl">
                    <motion.h1
                        className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-8 drop-shadow-xl"
                        initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        Secure Financial Control,{' '}
                        <br className="hidden md:block" />
                        <span className="nova-gradient-text drop-shadow-md pb-1">
                            Built for the Next Generation.
                        </span>
                    </motion.h1>

                    <motion.p
                        className="font-body text-lg md:text-xl lg:text-2xl text-foreground/80 max-w-3xl mb-12 leading-relaxed drop-shadow-md"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                    >
                        Atomic transfers. Real-time balance updates. Integrated
                        payment infrastructure — engineered with transactional
                        integrity.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row flex-wrap gap-5"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                    >
                        <Link
                            href="/login"
                            className="nova-gradient text-primary-foreground font-body font-semibold px-10 py-4 rounded-xl text-lg hover:opacity-90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_-5px_hsl(var(--nova-violet)/0.4)] hover:shadow-[0_0_40px_0px_hsl(var(--nova-violet)/0.6)] inline-block text-center"
                        >
                            Launch Platform
                        </Link>
                        <button className="nova-glass nova-glow-border font-body font-medium px-10 py-4 rounded-xl text-lg text-foreground hover:bg-muted/30 transition-all hover:scale-105 active:scale-95 backdrop-blur-md">
                            Explore Architecture
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
