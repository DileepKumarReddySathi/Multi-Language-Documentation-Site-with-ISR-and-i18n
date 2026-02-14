
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FlexSearch from "flexsearch";
import { Search as SearchIcon, X, Loader2 } from "lucide-react";

interface SearchResult {
    id: string;
    slug: string;
    lang: string;
    version: string;
    title: string;
    content: string;
}

export default function Search() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [loading, setLoading] = useState(false); // Loading index
    const [indexReady, setIndexReady] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const indexRef = useRef<any>(null);
    const dataRef = useRef<SearchResult[]>([]);
    const router = useRouter();

    useEffect(() => {
        // Load search index on mount or on first focus
        const loadIndex = async () => {
            if (indexReady || loading) return;
            setLoading(true);
            try {
                const res = await fetch('/api/search');
                const data: SearchResult[] = await res.json();

                const index = new FlexSearch.Document({
                    document: {
                        id: "id",
                        index: ["title", "content"],
                        store: ["title", "slug", "lang", "version"]
                    },
                    tokenize: "forward",
                });

                data.forEach((doc) => {
                    index.add(doc as any);
                });

                indexRef.current = index;
                dataRef.current = data;
                setIndexReady(true);
            } catch (error) {
                console.error("Failed to load search index", error);
            } finally {
                setLoading(false);
            }
        };

        // Load immediately for this task, or optimize to load on focus
        loadIndex();
    }, [indexReady, loading]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const q = e.target.value;
        setQuery(q);

        if (!q.trim() || !indexRef.current) {
            setResults([]);
            return;
        }

        const searchResults = indexRef.current.search(q, { limit: 10 });
        // FlexSearch document search returns generic array of results grouped by field
        // We need to flatten and deduplicate, or just pick the best matches.
        // Result format: [{ field: 'title', result: [id1, id2] }, { field: 'content', result: [id3] }]

        const uniqueIds = new Set<string>();
        searchResults.forEach((fieldResult: any) => {
            fieldResult.result.forEach((id: string) => uniqueIds.add(id));
        });

        const mappedResults = Array.from(uniqueIds).map(id => {
            return dataRef.current.find(item => item.id === id);
        }).filter(Boolean) as SearchResult[];

        setResults(mappedResults);
    };

    const clearSearch = () => {
        setQuery("");
        setResults([]);
        setIsOpen(false);
    };

    return (
        <div className="relative w-full max-w-sm">
            <div className="relative">
                <SearchIcon className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                    data-testid="search-input"
                    type="text"
                    placeholder="Search docs..."
                    className="w-full rounded-md border border-input bg-background pl-9 pr-8 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={query}
                    onChange={handleSearch}
                    onFocus={() => setIsOpen(true)}
                    onBlur={() => setTimeout(() => setIsOpen(false), 200)} // Delay to allow click
                />
                {(query || loading) && (
                    <div className="absolute right-2.5 top-2.5 h-4 w-4">
                        {loading ? <Loader2 className="h-4 w-4 animate-spin opacity-50" /> :
                            query ? <X className="h-4 w-4 cursor-pointer hover:text-foreground text-muted-foreground" onClick={clearSearch} /> : null
                        }
                    </div>
                )}
            </div>

            {/* Results Dropdown */}
            {isOpen && query && (
                <div data-testid="search-results" className="absolute top-full mt-2 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95 z-50 overflow-hidden">
                    {results.length > 0 ? (
                        <ul className="max-h-[300px] overflow-y-auto py-2">
                            {results.map((result) => (
                                <li key={result.id}>
                                    <Link
                                        href={`/${result.lang}/docs/${result.version}/${result.slug}`}
                                        className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                                        onClick={clearSearch}
                                    >
                                        <div className="font-medium">{result.title}</div>
                                        <div className="text-xs text-muted-foreground truncate">
                                            {result.version} • {result.lang.toUpperCase()}
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div data-testid="search-no-results" className="p-4 text-sm text-center text-muted-foreground">
                            No results found.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
