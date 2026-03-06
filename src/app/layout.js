import './globals.css';
import { Providers } from '@/components/Providers';
import Script from 'next/script';

export const metadata = {
    title: 'Nova Vault Prime',
    description: 'Secure Digital Asset Infrastructure',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased font-body bg-background text-foreground">
                <Providers>{children}</Providers>
                <Script
                    src="https://app.sandbox.midtrans.com/snap/snap.js"
                    data-client-key="Mid-client-g5-ncU650yXoCexu"
                    strategy="beforeInteractive"
                />
            </body>
        </html>
    );
}
