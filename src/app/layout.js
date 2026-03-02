import './globals.css';
import { Providers } from '@/components/Providers';

export const metadata = {
    title: 'Nova Vault Prime',
    description: 'Secure Digital Asset Infrastructure',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased font-body bg-background text-foreground">
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
