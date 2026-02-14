
"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { i18n } from "@/i18n-config";

export default function LanguageSwitcher() {
    const pathname = usePathname();

    const redirectedPathName = (locale: string) => {
        if (!pathname) return "/";
        const segments = pathname.split("/");
        segments[1] = locale;
        return segments.join("/");
    };

    return (
        <div data-testid="language-switcher" className="flex gap-2">
            {i18n.locales.map((locale) => {
                return (
                    <Link
                        key={locale}
                        href={redirectedPathName(locale)}
                        className="px-2 py-1 text-sm rounded hover:bg-muted"
                    >
                        {locale.toUpperCase()}
                    </Link>
                );
            })}
        </div>
    );
}
