'use client';

import { clsx } from 'clsx';
import { useEffect, useState } from 'react';

export function TableOfContents({ headings, dictionary }: { headings: any[]; dictionary: any }) {
    const [activeId, setActiveId] = useState<string>('');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '0% 0% -80% 0%' }
        );

        headings.forEach((heading) => {
            const element = document.getElementById(heading.slug);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, [headings]);

    if (headings.length === 0) return null;

    return (
        <div data-testid="table-of-contents" className="hidden xl:block w-64 shrink-0 px-4 py-6 sticky top-14">
            <h4 className="font-semibold mb-4 text-sm">{dictionary.common.toc}</h4>
            <ul className="space-y-2 text-sm">
                {headings.map((heading) => (
                    <li
                        key={heading.slug}
                        style={{ paddingLeft: `${(heading.level - 1) * 1}rem` }}
                    >
                        <a
                            href={`#${heading.slug}`}
                            data-testid={`toc-link-${heading.slug}`}
                            data-active={activeId === heading.slug ? 'true' : undefined}
                            className={clsx(
                                'block transition-colors',
                                activeId === heading.slug
                                    ? 'text-foreground font-medium'
                                    : 'text-muted-foreground hover:text-foreground'
                            )}
                        >
                            {heading.text}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
