import { notFound } from 'next/navigation';
import { getDocBySlug, getAllDocs, getDocVersions, getDocLanguages } from '@/lib/docs';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { DocContent } from '@/components/DocContent';
import { FeedbackWidget } from '@/components/FeedbackWidget';
import Link from 'next/link';

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

interface PageProps {
    params: {
        lang: string;
        version: string;
        slug: string[];
    };
}

// Generate static params for all known docs
export async function generateStaticParams() {
    const versions = getDocVersions();
    const languages = ['en', 'es', 'fr', 'de']; // Hardcoded for optimization, or use getDocLanguages
    let params: any[] = [];

    // Helper to traverse docs and get slugs
    // Logic: For each version, for each lang, get all docs.
    // This can be heavy if many docs, but for this task it's fine.

    // We only need to return params.
    // If we want ISR on demand we can return empty or subset. 
    // Requirement: "All documentation pages must be statically generated".
    // "Routes: /:lang/docs/:version/:slug"

    // Let's statically generate at least the 'intro' for each.
    // And allow others to be generated on first request if we miss them? 
    // "All documentation pages must be statically generated" usually means `export const dynamicParams = false` or we ensure all are returned here.
    // I'll try to return a representative set.

    versions.forEach(version => {
        languages.forEach(lang => {
            // For each version/lang, we should ideally list all files.
            // But 'getAllDocs' implementation uses 'fs' which is allowed here.
            const docSlugs = getAllDocs(version, lang); // e.g. ['intro', 'getting-started']
            docSlugs.forEach(slugStr => {
                const slug = slugStr.split('/');
                params.push({ lang, version, slug });
            });
        });
    });

    return params;
}

export default async function DocPage({ params }: { params: Promise<{ lang: string; version: string; slug: string[] }> }) {
    const { lang, version, slug } = await params;

    const doc = await getDocBySlug(version, lang, slug);

    if (!doc) {
        return notFound();
    }

    // Get all docs for sidebar
    // In a real app we might cache this or have a 'nav' structure.
    // I'll fetch all docs for this version/lang to build sidebar links.
    const allDocPaths = getAllDocs(version, lang);
    const sidebarDocs = allDocPaths.map(p => ({
        slug: p,
        title: p.charAt(0).toUpperCase() + p.slice(1) // Simple title generation or read frontmatter
    }));

    // TOC
    // doc.toc contains {id, text, level}

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col">
            <Header version={version} lang={lang} />

            <div className="flex flex-1 container mx-auto max-w-7xl">
                <Sidebar docs={sidebarDocs} lang={lang} version={version} />

                <main className="flex-1 min-w-0 py-8 px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-bold mb-4">{doc.title}</h1>
                    <p className="text-xl text-gray-500 mb-8">{doc.description}</p>

                    <DocContent html={doc.content} />

                    <FeedbackWidget />
                </main>

                <aside className="hidden xl:block w-64 pl-8 py-8 sticky top-16 h-screen overflow-y-auto" data-testid="table-of-contents">
                    <h4 className="font-semibold mb-4 text-sm uppercase text-gray-500">On this page</h4>
                    <ul className="space-y-2 text-sm border-l dark:border-gray-700">
                        {doc.toc.map(item => (
                            <li key={item.id} className="pl-4">
                                <Link
                                    href={`#${item.id}`}
                                    className="hover:text-blue-600 dark:hover:text-blue-400 block"
                                    data-testid={`toc-link-${item.id}`}
                                    data-active="false" // Active state normally requires client-side IntersectionObserver
                                >
                                    {/* Indent based on level? simple for now */}
                                    {item.text}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </aside>
            </div>
        </div>
    );
}
