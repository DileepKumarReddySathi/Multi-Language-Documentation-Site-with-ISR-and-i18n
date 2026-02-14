
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const docsDirectory = path.join(process.cwd(), '_docs');

export interface DocData {
    slug: string;
    version: string;
    lang: string;
    title: string;
    date: string;
    content: string;
    [key: string]: any;
}

export async function getDocData(version: string, lang: string, slug: string): Promise<DocData> {
    const fullPath = path.join(docsDirectory, version, lang, `${slug}.md`);

    if (!fs.existsSync(fullPath)) {
        throw new Error(`Document not found: ${fullPath}`);
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    return {
        slug,
        version,
        lang,
        content: matterResult.content,
        ...matterResult.data as { title: string; date: string },
    };
}

export function getAllDocs(version: string, lang: string) {
    const dirPath = path.join(docsDirectory, version, lang);
    if (!fs.existsSync(dirPath)) {
        return [];
    }
    const fileNames = fs.readdirSync(dirPath);
    return fileNames.map((fileName) => {
        return {
            params: {
                slug: fileName.replace(/\.md$/, ''),
                version,
                lang
            },
        };
    });
}

export function getVersions() {
    return ['v1', 'v2', 'v3'];
}
