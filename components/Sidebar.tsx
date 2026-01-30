'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar({ docs, lang, version }: { docs: { title: string; slug: string }[], lang: string, version: string }) {
    const pathname = usePathname();

    return (
        <aside className="w-64 h-screen sticky top-0 bg-gray-50 dark:bg-gray-900 border-r dark:border-gray-700 overflow-y-auto hidden md:block" data-testid="sidebar">
            <nav className="p-4 space-y-2">
                <h3 className="font-bold text-gray-500 uppercase text-xs mb-4">Documentation</h3>
                {docs.map((doc) => {
                    const href = `/${lang}/docs/${version}/${doc.slug}`;
                    const isActive = pathname === href;
                    return (
                        <Link
                            key={doc.slug}
                            href={href}
                            className={`block px-4 py-2 rounded-md transition-colors ${isActive
                                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 font-medium'
                                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                            data-testid={`sidebar-nav-link-${doc.slug}`}
                        >
                            {doc.title}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
