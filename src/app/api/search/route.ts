
import { NextResponse } from 'next/server';
import { getAllDocs, getDocData } from '@/lib/docs';
import { i18n } from '@/i18n-config';

export async function GET() {
    const versions = ['v1', 'v2', 'v3']; // Should match what's in lib/docs
    const locales = i18n.locales;

    const searchData = [];

    for (const ver of versions) {
        for (const lang of locales) {
            const docs = getAllDocs(ver, lang);
            for (const doc of docs) {
                try {
                    const { slug } = doc.params;
                    const data = await getDocData(ver, lang, slug);
                    searchData.push({
                        id: `${lang}-${ver}-${slug}`,
                        slug,
                        lang,
                        version: ver,
                        title: data.title,
                        // Basic content truncation for index size
                        content: data.content.substring(0, 5000)
                    });
                } catch (e) {
                    // Ignore missing files
                }
            }
        }
    }

    return NextResponse.json(searchData);
}
