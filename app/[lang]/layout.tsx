import { Providers } from '@/components/Providers';
import { Inter } from 'next/font/google';
import '@/app/globals.css';
import React from 'react';

// Import font
const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'Docs Portal',
    description: 'Enterprise Documentation Portal',
};

export async function generateStaticParams() {
    return [{ lang: 'en' }, { lang: 'es' }, { lang: 'fr' }, { lang: 'de' }];
}

export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    return (
        <html lang={lang} suppressHydrationWarning>
            <body className={inter.className}>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
