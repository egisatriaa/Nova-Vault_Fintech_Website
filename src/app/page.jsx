'use client';

import { useState, useCallback } from 'react';
import Preloader from '@/components/nova/Preloader';
import Navbar from '@/components/nova/Navbar';
import Hero from '@/components/nova/Hero';
import Infrastructure from '@/components/nova/Infrastructure';
import Features from '@/components/nova/Features';
import HowItWorks from '@/components/nova/HowItWorks';
import Security from '@/components/nova/Security';
import KursPreview from '@/components/nova/KursPreview';
import TechStack from '@/components/nova/TechStack';
import CTASection from '@/components/nova/CTASection';
import Footer from '@/components/nova/Footer';

export default function Home() {
    const [loaded, setLoaded] = useState(false);

    const handleComplete = useCallback(() => setLoaded(true), []);

    return (
        <>
            {!loaded && <Preloader onComplete={handleComplete} />}
            {loaded && (
                <div className="min-h-screen bg-background overflow-x-hidden">
                    <Navbar />
                    <Hero />
                    <Infrastructure />
                    <Features />
                    <HowItWorks />
                    <Security />
                    <KursPreview />
                    <CTASection />
                    <TechStack />
                    <Footer />
                </div>
            )}
        </>
    );
}
