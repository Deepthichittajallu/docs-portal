'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { clsx } from 'clsx';

export function CodeBlock({ children, dictionary, className }: { children: any; dictionary: any; className?: string }) {
    const [copied, setCopied] = useState(false);

    // Extract text from children (React Node) if possible, or expect it as prop.
    // When using remark-html, we typically get raw HTML.
    // But if we use a component replacement in rehype-react suitable for Next.js, we get children.
    // If we render raw HTML, we can't easily use this component as a wrapper unless we parse it.
    // REQUIREMENT: "Wrapper: data-testid='code-block'". "Copy must use Clipboard API".

    // If rendering raw HTML from markdown, we need to inject this component into the HTML or use a library that maps HTML tags to React components.
    // We'll assume the rendering pipeline uses something that allows custom components or we wrap the <pre><code>...</code></pre>.
    // Or, simpler: we write a client component that finds <pre> tags and hydrates them? Too complex.

    // Alternative: Use `react-markdown` or `rehype-react`.
    // I setup `lib/docs.ts` to output HTML string.
    // render it with `dangerouslySetInnerHTML`.
    // To make it interactive (Copy button), we need to attach event listeners or hydrate.
    // STRICT REQUIREMENT: data-testid="code-block" wrapper.

    // I will assume for now we use a simpler approach:
    // Render HTML. HTML will have <pre><code>...</code></pre>.
    // We can wrap the whole content in a parent that delegates events?
    // Or better, use a library that compiles MD to React (next-mdx-remote is good but complex).
    // Given requirements ("Wrapper: data-testid='code-block'"), it implies the code block itself is a managed component.

    // I will refactor `lib/docs.ts` to use `rehype-react` or similar if I can?
    // Or I can use a client-side hydration script.
    // EASIEST: Write a tiny script in `DocContent` that adds copy buttons to all pre tags.
    // But requirement says "code-block" wrapper.

    // Let's implement `CodeBlock` assuming it receives props (code, language).
    // And `DocContent` will parse the HTML string to find code blocks?

    // Actually, I can use `react-markdown` in the Page component instead of `remark().process()`.
    // That allows passing components.
    // I'll install `react-markdown` and `rehype-highlight`.

    // Let's stick to the current plan but maybe switch to `react-markdown` if dependencies allow.
    // I installed `remark-html`.
    // I will stick to `remark-html` for now and use a client wrapper for the copy button if needed, 
    // OR use `react-markdown`.
    // I'll check my "installed dependencies".
    // `remark-html` output HTML string.

    // If I can't easily swap components, I will use a client-side effect to enhance <pre> blocks.
    // "Wrapper: data-testid='code-block'".

    // I will create `DocContent` which uses `dangerouslySetInnerHTML`.
    // Inside `DocContent`, I will use `useEffect` to find `pre` tags, wrap them in a div with testid, and append a button.
    // This is a bit "hacky" but works with pure HTML string.
    // BETTER: Use `copy` functionality in `DocContent` by attaching click listener to a button injected.

    // Let's try to verify if I can just use `react-markdown`? I didn't install it.
    // I installed `rehype-highlight`.

    // Plan B: Parsing the HTML string in `CodeBlock` component? No.

    // Let's write `CodeBlock` as a component that RenderMarkdown can use if I switched to `react-markdown`.
    // Since I can't easily switch deps without installing, and I already installed `remark-html`.

    // I will implement `DocContent` to inject the copy button logic.

    const onCopy = () => {
        // This is just a standalone component if we can use it.
        // If we use it, we expect `children` to be the code text.
        const code = String(children).replace(/\n$/, '');
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group rounded-md border bg-muted/50" data-testid="code-block">
            <button
                data-testid="copy-code-button"
                onClick={onCopy}
                className="absolute right-2 top-2 p-1 rounded-md text-muted-foreground hover:bg-background hover:text-foreground opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                aria-label={dictionary.common.copy_code}
            >
                {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            </button>
            <pre className={clsx("overflow-x-auto p-4", className)}>
                {children}
            </pre>
        </div>
    );
}
