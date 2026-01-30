'use client';

import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown } from 'lucide-react';

export function VersionSelector({ versions }: { versions: string[] }) {
    const pathname = usePathname();
    const router = useRouter();

    // Path usually /:lang/docs/:version/...
    const segments = pathname.split('/');
    const currentLang = segments[1];
    const currentVersion = segments[2] === 'docs' ? segments[3] : versions[0];

    const handleVersionChange = (newVersion: string) => {
        // Navigate to /:lang/docs/:newVersion/intro (defaulting to intro or preserving slug if possible)
        // For simplicity, let's go to intro of that version
        router.push(`/${currentLang}/docs/${newVersion}/intro`);
    };

    return (
        <div className="relative group" data-testid="version-selector">
            <button className="flex items-center gap-1 font-semibold px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                {currentVersion} <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 w-32 bg-white dark:bg-gray-900 shadow-lg rounded border dark:border-gray-700 hidden group-hover:block z-50">
                {versions.map(v => (
                    <button
                        key={v}
                        onClick={() => handleVersionChange(v)}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                        {v}
                    </button>
                ))}
            </div>
        </div>
    );
}
