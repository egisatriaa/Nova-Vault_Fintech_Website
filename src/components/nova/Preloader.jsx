import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(onComplete, 800);
                    return 100;
                }
                return prev + 1;
            });
        }, 40);
        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div className="flex flex-col items-center justify-center">
            <motion.h1
                className="font-display text-5xl md:text-7xl font-bold mb-12 nova-gradient-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                Nova Vault
            </motion.h1>
            <div className="w-64 md:w-80 h-[2px] bg-muted rounded-full overflow-hidden">
                <motion.div
                    className="h-full nova-gradient rounded-full"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: 'linear' }}
                />
            </div>
            <motion.p
                className="mt-4 text-sm text-muted-foreground font-body"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
            >
                {progress}%
            </motion.p>
        </div>
    );
};

export default Preloader;
