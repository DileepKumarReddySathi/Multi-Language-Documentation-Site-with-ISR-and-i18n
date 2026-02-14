
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function VersionSelector() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    // Extract current version
    const segments = pathname?.split("/") || [];
    const currentVersion = segments[3] || "v1"; // /[lang]/docs/[version]/...

    const versions = ["v1", "v2", "v3"];

    const getVersionedPath = (ver: string) => {
        if (!pathname) return "/";
        const parts = pathname.split("/");
        // path: /en/docs/v1/intro
        // parts: ["", "en", "docs", "v1", "intro"]
        if (parts.length >= 4 && parts[2] === "docs") {
            parts[3] = ver;
            return parts.join("/");
        }
        return pathname; // Fallback if not on a doc page
    };

    if (!pathname?.includes("/docs/")) return null;

    return (
        <div className="relative">
            <button
                data-testid="version-selector"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-1 px-3 py-1 text-sm border rounded-md hover:bg-muted"
            >
                {currentVersion} <ChevronDown className="w-4 h-4" />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-1 w-24 bg-popover border rounded-md shadow-lg z-50 flex flex-col">
                    {versions.map((ver) => (
                        <Link
                            key={ver}
                            href={getVersionedPath(ver)}
                            data-testid={`version-option-${ver}`}
                            className="px-3 py-2 text-sm hover:bg-muted text-left"
                            onClick={() => setIsOpen(false)}
                        >
                            {ver}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
