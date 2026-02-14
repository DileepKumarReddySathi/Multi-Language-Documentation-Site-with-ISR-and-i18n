
"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TOCHeading {
    id: string;
    text: string;
    level: number;
}

export default function TableOfContents() {
    const [headings, setHeadings] = useState<TOCHeading[]>([]);
    const [activeId, setActiveId] = useState<string>("");

    useEffect(() => {
        const elements = Array.from(document.querySelectorAll("h2, h3"))
            .map((elem) => ({
                id: elem.id,
                text: elem.textContent || "",
                level: Number(elem.tagName.substring(1)),
            }));
        setHeadings(elements);
    }, []); // Run on mount

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: "0px 0px -80% 0px" }
        );

        headings.forEach((heading) => {
            const element = document.getElementById(heading.id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, [headings]);

    if (headings.length === 0) return null;

    return (
        <div data-testid="table-of-contents" className="hidden lg:block">
            <h4 className="font-semibold mb-2 text-sm">On This Page</h4>
            <nav className="flex flex-col space-y-1">
                {headings.map((heading) => (
                    <a
                        key={heading.id}
                        href={`#${heading.id}`}
                        data-testid={`toc-link-${heading.id}`}
                        data-active={activeId === heading.id ? "true" : undefined}
                        className={cn(
                            "text-sm hover:text-foreground hover:underline transition-colors line-clamp-1",
                            activeId === heading.id ? "font-medium text-foreground" : "text-muted-foreground",
                            heading.level === 3 && "pl-4"
                        )}
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(heading.id)?.scrollIntoView({ behavior: "smooth" });
                            setActiveId(heading.id);
                        }}
                    >
                        {heading.text}
                    </a>
                ))}
            </nav>
        </div>
    );
}
