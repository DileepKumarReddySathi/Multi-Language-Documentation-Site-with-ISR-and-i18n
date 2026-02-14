
import Sidebar from "@/components/Sidebar";

export default function DocsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex w-full flex-col md:flex-row">
            <Sidebar className="hidden md:block" />
            <main className="flex-1">
                {children}
            </main>
        </div>
    );
}
