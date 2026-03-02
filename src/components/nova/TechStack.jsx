import { motion } from 'framer-motion';
import LogoLoop from '../LogoLoop';
const techLogos = [
    { src: '/bca.svg', alt: 'BCA' },
    { src: '/bni.svg', alt: 'BNI' },
    { src: '/bri.svg', alt: 'BRI' },
    { src: '/bsi.svg', alt: 'BSI' },
    { src: '/dana.svg', alt: 'DANA' },
    { src: '/gopay.svg', alt: 'GoPay' },
    { src: '/jago.svg', alt: 'Jago' },
    { src: '/mandiri.svg', alt: 'Mandiri' },
    { src: '/ovo.svg', alt: 'OVO' },
    { src: '/paypal.svg', alt: 'PayPal' },
];

const TechStack = () => (
    <section
        id="integration"
        className="nova-section overflow-hidden"
        style={{ backgroundColor: '#18152e' }}
    >
        <div className="w-full max-w-[1440px] auto px-6 lg:px-12">
            <motion.h2
                className="font-display text-3xl md:text-5xl font-bold text-center mb-14"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                Supported{' '}
                <span className="nova-gradient-text">Financial Networks</span>
            </motion.h2>

            <div
                className="relative w-full overflow-hidden"
                style={{ minHeight: '120px' }}
            >
                <LogoLoop
                    logos={techLogos}
                    speed={70}
                    direction="left"
                    logoHeight={60}
                    gap={100}
                    hoverSpeed={20}
                    scaleOnHover
                    fadeOut
                    fadeOutColor="#18152e" // matching the section background
                    ariaLabel="Technology stack"
                />
            </div>
        </div>
    </section>
);

export default TechStack;
