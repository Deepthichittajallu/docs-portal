import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';

// Function to walk directory and gather all docs
function getAllDocs() {
    const docsDirectory = path.join(process.cwd(), '_docs');
    const results: any[] = [];

    function traverse(dir: string, relativePath: string) {
        if (!fs.existsSync(dir)) return;
        const files = fs.readdirSync(dir);

        files.forEach((file) => {
            const fullPath = path.join(dir, file);
            const stat = fs.statSync(fullPath);

            if (stat.isDirectory()) {
                traverse(fullPath, path.join(relativePath, file));
            } else if (file.endsWith('.md')) {
                const content = fs.readFileSync(fullPath, 'utf8');
                const { data, content: body } = matter(content);

                // Extract version and lang from path
                // relativePath format: v1/en/slug...
                const parts = relativePath.split(path.sep); // might be backslash on windows
                // Normalize
                const normalizedParts = relativePath.split(/[/\\]/);
                const version = normalizedParts[0];
                const lang = normalizedParts[1];

                if (version && lang) {
                    const slug = file.replace(/\.md$/, '');
                    // Construct full slug: /lang/docs/version/slug
                    const finalSlug = `/${lang}/docs/${version}/${normalizedParts.slice(2).join('/')}/${slug}`;

                    results.push({
                        id: finalSlug,
                        title: data.title || slug,
                        content: body, // Full content for search indexing. In prod, maybe snippet?
                        slug: finalSlug,
                        section: version
                    });
                }
            }
        });
    }

    traverse(docsDirectory, '');
    return results;
}

export async function GET() {
    const docs = getAllDocs();
    // Return simple JSON array
    return NextResponse.json(docs);
}
