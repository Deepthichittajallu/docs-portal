import { SwaggerWrapper } from '@/components/Swagger';
import { Header } from '@/components/Header';

export const metadata = {
    title: 'API Reference',
};

// Revalidate every 60 seconds
export const revalidate = 60;

export async function generateStaticParams() {
    return [
        { lang: 'en' }, { lang: 'es' }, { lang: 'fr' }, { lang: 'de' }
    ];
}


export default async function ApiReferencePage({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Use v1 as default version for header in API ref */}
            <Header version="v1" lang={lang} />
            <main className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-6">API Reference</h1>
                <SwaggerWrapper specUrl="/openapi.json" />
            </main>
        </div>
    );
}
