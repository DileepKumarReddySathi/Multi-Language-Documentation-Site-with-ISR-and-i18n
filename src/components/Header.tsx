
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import VersionSelector from "./VersionSelector";
import Search from "./Search";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="hidden font-bold sm:inline-block">
                            Docs Site
                        </span>
                    </Link>
                </div>
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        <Search />
                        {/* <div data-testid="search-input" className="relative w-full max-w-sm">
                <input type="text" placeholder="Search documentation..." className="w-full px-3 py-1 border rounded text-sm bg-muted" />
            </div>
            <div data-testid="search-results" className="hidden"></div>
            <div data-testid="search-no-results" className="hidden"></div> */}
                    </div>
                    <nav className="flex items-center gap-2">
                        <VersionSelector />
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </nav>
                </div>
            </div>
        </header>
    );
}
