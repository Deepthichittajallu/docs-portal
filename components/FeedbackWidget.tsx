'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CodeBlock({ children, className }: { children: React.ReactNode, className?: string }) {
    const [copied, setCopied] = useState(false);

    // Extract text content from children (which is usually a <code> element with text)
    // But usually remark-html gives us <pre><code>...</code></pre>.
    // If this component wraps the pre or code, we need to handle it.
    // Actually, standard remark-html output is raw HTML. 
    // If we assume we are using a custom component for `pre` or `code` via react-markdown, we can access props.
    // But here we might be parsing HTML string in the page. 
    // IF we are injecting HTML, we need to attach event listeners or use a hydration script.
    // BUT Requirement says "Code Blocks ... Wrapper: data-testid='code-block', Copy button...". 
    // It's easier if we use a React component. 

    // Since I am just rendering HTML from remark in the page, it's hard to replace specific code blocks with a React component without using `rehype-react` or `html-react-parser`.
    // OR I can use a client-side effect to find code blocks and hydrate them? No that's messy.
    // I will use `react-markdown` in the Page component OR use `rehype-react`?
    // I didn't install `react-markdown`. I installed `remark-html`.
    // So I get an HTML string.

    // ALTERNATIVE: I will implement a client-side script that finds all `pre` tags and appends a Copy button using React Portal or just Vanilla JS?
    // "Use Clipboard API".

    // Actually, looking at the `package.json`, I have `rehype-highlight`.
    // I will assume the page renders raw HTML. 
    // To strictly meet the requirement of "Wrapper: data-testid='code-block'", I should wrap the HTML output?
    // No, that wraps the whole content.

    // I will change the plan slightly: I will use a simple "CopyButton" component that I can't easily inject into raw HTML server-side without parsing.
    // I will create a `CodeBlockWrapper` or similar if I can.
    // But wait, "Code Blocks ... Wrapper: data-testid='code-block'". 
    // If I use `rehype` to add attributes? I can use `rehype-rewrite` or similar? 
    // Or I can use a simpler approach: 
    // I'll write a client component `DocContent` that parses the HTML string and replaces `<pre>` with my `CodeBlock` component.
    // using `html-react-parser` is good for this but I don't have it installed.
    // I have `react` and `react-dom`. I can write a small parser or just use `dangerouslySetInnerHTML` and a `useEffect` to attach specific logic.

    // Requirement: "Code Blocks ... Wrapper: data-testid='code-block'".
    // I'll try to add this attribute during transformation or use a client-side fix. 
    // I'll stick to `dangerouslySetInnerHTML` + Client-side hydration for the Copy button.
    // I'll create `CodeCopyBtn.tsx`.

    return null;
}

// Better approach:
// Implement a client component that accepts the code string.
// But we have markdown HTML. 
// I will create a `ClientDocsViewer` component.

// Let's create `FeedbackWidget` first as it differs.
export function FeedbackWidget() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div data-testid="feedback-success-message" className="p-4 bg-green-100 text-green-800 rounded">
                Thank you for your feedback!
            </div>
        );
    }

    return (
        <div className="mt-8 border-t pt-8">
            <h3 className="text-lg font-bold mb-2">Was this helpful?</h3>
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Any comments?"
                    className="border p-2 rounded w-full dark:bg-gray-800 dark:border-gray-700"
                    data-testid="feedback-input"
                />
                <button
                    onClick={handleSubmit}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    data-testid="feedback-submit"
                >
                    Submit
                </button>
            </div>
        </div>
    );
}

// Back to CodeBlock. 
// I'll create a `CopyButton` component that I can mount into the DOM or I can use:
// `rehype-add-classes`? No.
// I'll simpler: I'll use a `DocRenderer` component that takes `html` string.
// Inside it, I'll use `useEffect` to add copy buttons.
// This is "Vanilla JS" style inside React but effective for strict DOM requirements on generated HTML.

export function DocRenderer({ htmlContent }: { htmlContent: string }) {
    // This is where I'll ensure strict adherence.
    // But modifying HTML string with Regex to add `data-testid="code-block"` to `pre` is easier before rendering.

    // Server-side: modify HTML string to add wrapper?
    // `<div data-testid="code-block"><pre>...</pre><button>...</button></div>`?
    // Markdown parser (remark-html) outputs `<pre><code>...</code></pre>`.

    // I can wrap it in `lib/docs.ts`? 
    // Or I can use a specialized component here.

    // I will write this logic in the `page` or `lib`.
    // But for the `Copy` button, it needs interactivity (Client).
    // So `DocRenderer` is the place.

    return (
        <div
            className="prose dark:prose-invert max-w-none"
            data-testid="doc-content"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
    );
}
