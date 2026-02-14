
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils"; // Assuming utils exists, if not I'll create it or inline it.
// If not exists, I'll inline cn or create lib/utils.ts
import { useState } from "react";
import { ChevronRight, ChevronDown, Menu } from "lucide-react";

// Mock data for Sidebar, in real app this could be passed as props
const sidebarNav = [
    {
        title: "Getting Started",
        items: [
            {
                title: "Introduction",
                href: "/introduction",
            },
            {
                title: "Installation",
                href: "/installation",
            },
            {
                title: "Getting Started",
                href: "/getting-started"
            }
        ],
    },
    {
        title: "Core Concepts",
        items: [
            {
                title: "Routing",
                href: "/routing",
            },
            {
                title: "Data Fetching",
                href: "/data-fetching",
            },
        ],
    },
];

export default function Sidebar({ className }: { className?: string }) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    // Extract lang and version from pathname
    const segments = pathname?.split("/") || [];
    const lang = segments[1] || "en";
    const version = segments[3] || "v1";

    // If not in docs, maybe don't show sidebar or show empty? 
    // Requirement says "A collapsible sidebar...". 
    // Usually sidebar is persistent in docs layout.

    return (
        <>
            <button className="md:hidden fixed z-40 bottom-4 right-4 p-3 bg-primary text-primary-foreground rounded-full shadow-lg" onClick={() => setIsOpen(!isOpen)}>
                <Menu />
            </button>
            <aside
                data-testid="sidebar"
                className={cn(
                    "fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 border-r md:sticky md:block md:w-64 bg-background overflow-y-auto",
                    isOpen && "block absolute left-0 w-3/4 bg-background h-screen border-r shadow-2xl Top-0",
                    className
                )}
            >
                <div className="h-full py-6 pr-6 lg:py-8">
                    {sidebarNav.map((item, index) => (
                        <div key={index} className="pb-4 pl-4">
                            <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">
                                {item.title}
                            </h4>
                            {item.items?.length && (
                                <div className="grid grid-flow-row auto-rows-max text-sm">
                                    {item.items.map((subItem, index) => {
                                        const href = `/${lang}/docs/${version}${subItem.href}`;
                                        const isActive = pathname === href;

                                        return (
                                            <Link
                                                key={index}
                                                href={href}
                                                data-testid={`sidebar-nav-link-${subItem.href.replace("/", "")}`}
                                                className={cn(
                                                    "group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground",
                                                    isActive && "font-medium text-foreground bg-accent"
                                                )}
                                            >
                                                {subItem.title}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </aside>
        </>
    );
}
