import { GalleryVerticalEnd, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { LoginForm } from '@/components/login-form';
import Particles from '@/components/Particles';

export default function LoginPage() {
    return (
        <div className="bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-600 via-zinc-900 to-black flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 relative overflow-hidden">
            <div className="absolute inset-0 z-0 pointer-events-none">
                <Particles
                    particleColors={['#ffffff', '#cccccc']}
                    particleCount={250}
                    particleSpread={10}
                    speed={0.1}
                    particleBaseSize={100}
                    moveParticlesOnHover={true}
                    alphaParticles={true}
                    disableRotation={false}
                    pixelRatio={1}
                />
            </div>
            <Link
                href="/"
                className="absolute top-8 left-8 sm:left-12 flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium"
            >
                <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
            <div className="flex w-full max-w-sm flex-col gap-6 z-10">
                <Link
                    href="/"
                    className="flex items-center gap-4 self-center font-display font-bold text-3xl text-white drop-shadow-md"
                >
                    <img
                        src="/logonv.svg"
                        alt="Nova Vault Logo"
                        className="h-12 w-auto drop-shadow-lg"
                    />
                   
                </Link>
                <LoginForm />
            </div>
        </div>
    );
}
