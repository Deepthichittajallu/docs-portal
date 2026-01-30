'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
    const pathname = usePathname();
    const router = useRouter();

    // Assumes pathname starts with /:lang/...
    const currentLang = pathname.split('/')[1] || 'en';

    const handleCreatePath = (newLang: string) => {
        const segments = pathname.split('/');
        segments[1] = newLang;
        return segments.join('/');
    };

    const changeLanguage = (newLang: string) => {
        router.push(handleCreatePath(newLang));
    };

    return (
        <div className="relative group" data-testid="language-switcher">
            <button className="flex items-center gap-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                <Globe size={20} />
                <span className="uppercase">{currentLang}</span>
            </button>
            <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-900 shadow-lg rounded hidden group-hover:block border dark:border-gray-700 z-50">
                {['en', 'es', 'fr', 'de'].map((lang) => (
                    <button
                        key={lang}
                        onClick={() => changeLanguage(lang)}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 uppercase"
                    >
                        {lang}
                    </button>
                ))}
            </div>
        </div>
    );
}
