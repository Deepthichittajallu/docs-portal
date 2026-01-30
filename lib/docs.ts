import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';

const DOCS_DIRECTORY = path.join(process.cwd(), '_docs');

export interface Doc {
    slug: string[];
    title: string;
    description?: string;
    content: string;
    version: string;
    language: string;
    toc: { id: string; text: string; level: number }[];
}

export function getDocVersions(): string[] {
    return fs.readdirSync(DOCS_DIRECTORY).filter(file => !file.startsWith('.'));
}

export function getDocLanguages(version: string): string[] {
    const versionPath = path.join(DOCS_DIRECTORY, version);
    if (!fs.existsSync(versionPath)) return [];
    return fs.readdirSync(versionPath).filter(file => !file.startsWith('.'));
}

export async function getDocBySlug(version: string, language: string, slug: string[]): Promise<Doc | null> {
    const realSlug = slug.join('/');
    const fullPath = path.join(DOCS_DIRECTORY, version, language, `${realSlug}.md`);

    if (!fs.existsSync(fullPath)) {
        return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    // Parse TOC
    const toc: { id: string; text: string; level: number }[] = [];
    const headingRegex = /^(#{2,3})\s+(.*)$/gm;
    let match;
    while ((match = headingRegex.exec(content)) !== null) {
        const level = match[1].length;
        const text = match[2];
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        toc.push({ id, text, level });
    }

    // Use remark to convert markdown to HTML (required for some simple rendering if avoiding MDX for strict requirements, but specs said "Docs Format: Markdown (.md)")
    // The user didn't specify MDX, just Markdown. Using react-markdown or similar in component is better.
    // But here we just return content.

    return {
        slug,
        title: data.title,
        description: data.description,
        content,
        version,
        language,
        toc,
    };
}

export function getAllDocs(version: string, language: string) {
    const dir = path.join(DOCS_DIRECTORY, version, language);
    if (!fs.existsSync(dir)) return [];

    // Recursive read directory
    function getFiles(dir: string, prefix: string = '') {
        const files = fs.readdirSync(dir);
        let results: string[] = [];
        files.forEach(file => {
            if (fs.statSync(path.join(dir, file)).isDirectory()) {
                results = results.concat(getFiles(path.join(dir, file), path.join(prefix, file)));
            } else {
                if (file.endsWith('.md')) {
                    results.push(path.join(prefix, file.replace(/\.md$/, '')));
                }
            }
        });
        return results;
    }

    return getFiles(dir);
}
