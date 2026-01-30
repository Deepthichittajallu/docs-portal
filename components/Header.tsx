import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { VersionSelector } from './VersionSelector';
import { Search } from './Search';
import { Menu } from 'lucide-react';
import Link from 'next/link';

export function Header({ version, lang }: { version: string, lang: string }) {
    return (
        <header className="h-16 border-b dark:border-gray-700 bg-white dark:bg-gray-900 flex items-center px-4 justify-between sticky top-0 z-40">
            <div className="flex items-center gap-4">
                <button className="md:hidden p-2 text-gray-600 dark:text-gray-300">
                    <Menu size={24} />
                </button>
                <Link href="/" className="font-bold text-xl">DocsPortal</Link>
                <div className="hidden md:block">
                    <VersionSelector versions={['v1', 'v2', 'v3']} />
                </div>
            </div>

            <div className="flex-1 max-w-xl mx-4 hidden md:block">
                <Search lang={lang} version={version} />
            </div>

            <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <ThemeToggle />
            </div>
        </header>
    );
}
