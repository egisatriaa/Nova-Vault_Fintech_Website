import { loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NovaLoading({ className, size = 'md' }) {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-10 h-10',
        xl: 'w-16 h-16',
    };

    return (
        <div className={cn('flex items-center justify-center', className)}>
            <div
                className={cn(
                    'animate-spin rounded-full border-2 border-t-transparent nova-border',
                    sizeClasses[size] || sizeClasses.md,
                )}
                style={{
                    borderImage:
                        'linear-gradient(135deg, hsl(var(--nova-violet)), hsl(var(--nova-blue))) 1',
                    borderTopColor: 'transparent',
                }}
            ></div>
            {/* Alternative SVG version for better gradient support */}
            <svg
                className={cn(
                    'animate-spin',
                    sizeClasses[size] || sizeClasses.md,
                )}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient
                        id="nova-spinner-gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                    >
                        <stop offset="0%" stopColor="hsl(var(--nova-violet))" />
                        <stop offset="100%" stopColor="hsl(var(--nova-blue))" />
                    </linearGradient>
                </defs>
                <path
                    d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 9.27455 20.9097 6.80375 19.1414 5"
                    stroke="url(#nova-spinner-gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}
