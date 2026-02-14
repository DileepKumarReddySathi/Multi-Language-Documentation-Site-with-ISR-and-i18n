
import { getDocData } from "@/lib/docs";
import Link from "next/link";
import { Copy, ArrowRight, Book, Globe } from "lucide-react";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;

    // In a real app, you'd fetch localized content here or use a dictionary.
    const title = lang === "es" ? "Bienvenido" : lang === "fr" ? "Bienvenue" : lang === "de" ? "Willkommen" : "Welcome";
    const subtitle = lang === "es" ? "Documentación multilingüe con Next.js" : lang === "fr" ? "Documentation multilingue avec Next.js" : lang === "de" ? "Mehrsprachige Dokumentation mit Next.js" : "Multi-language documentation with Next.js";

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-8 text-center bg-background text-foreground">
            <div className="max-w-3xl space-y-8 animate-in fade-in zoom-in duration-500">
                <div className="flex justify-center mb-6">
                    <Book className="w-24 h-24 text-primary opacity-80" />
                </div>
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
                    {title}
                </h1>
                <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
                    {subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                    <Link
                        href={`/${lang}/docs/v1/introduction`}
                        className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white transition-all bg-primary rounded-lg hover:bg-primary/90 hover:scale-105 shadow-lg hover:shadow-primary/25"
                    >
                        Get Started
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                    <Link
                        href={`/${lang}/api-reference`}
                        className="inline-flex items-center justify-center px-6 py-3 text-base font-medium transition-all bg-secondary/50 rounded-lg hover:bg-secondary border border-border/50 hover:border-border backdrop-blur-sm"
                    >
                        API Reference
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-4 mt-12 sm:grid-cols-3 text-left">
                    <div className="p-6 rounded-xl bg-card/50 border border-border/50 hover:bg-card hover:border-primary/20 transition-all">
                        <div className="w-10 h-10 mb-4 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500">
                            <Copy className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">ISR Enabled</h3>
                        <p className="text-sm text-muted-foreground">Fast static generation with dynamic updates.</p>
                    </div>
                    <div className="p-6 rounded-xl bg-card/50 border border-border/50 hover:bg-card hover:border-primary/20 transition-all">
                        <div className="w-10 h-10 mb-4 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500">
                            <Globe className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">i18n Ready</h3>
                        <p className="text-sm text-muted-foreground">Built-in support for multiple languages.</p>
                    </div>
                    <div className="p-6 rounded-xl bg-card/50 border border-border/50 hover:bg-card hover:border-primary/20 transition-all">
                        <div className="w-10 h-10 mb-4 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500">
                            <Book className="w-5 h-5" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Docs First</h3>
                        <p className="text-sm text-muted-foreground">Optimized for reading and navigation.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
