'use client';

import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Copy, Check } from 'lucide-react';

const CopyBtn = ({ text }: { text: string }) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy!', err);
        }
    };

    return (
        <button
            onClick={handleCopy}
            data-testid="copy-code-button"
            className="absolute top-2 right-2 p-1 bg-gray-700 text-white rounded hover:bg-gray-600 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Copy code"
        >
            {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
    );
};

export function DocContent({ html }: { html: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const preTags = containerRef.current.querySelectorAll('pre');
        preTags.forEach((pre) => {
            if (pre.parentElement?.getAttribute('data-testid') === 'code-block') return; // already processed

            // Create wrapper
            const wrapper = document.createElement('div');
            wrapper.setAttribute('data-testid', 'code-block');
            wrapper.className = 'relative group my-4 rounded-lg overflow-hidden';

            // Insert wrapper before pre
            pre.parentNode?.insertBefore(wrapper, pre);
            // Move pre into wrapper
            wrapper.appendChild(pre);

            // Create container for button
            const btnContainer = document.createElement('div');
            wrapper.appendChild(btnContainer);

            // Get code text
            const code = pre.textContent || '';

            // Mount React component
            const root = createRoot(btnContainer);
            root.render(<CopyBtn text={code} />);
        });
    }, [html]);

    return (
        <div
            ref={containerRef}
            className="prose dark:prose-invert max-w-none"
            data-testid="doc-content"
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
