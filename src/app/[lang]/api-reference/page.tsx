
import SwaggerComponent from "@/components/SwaggerComponent";
import { i18n } from "@/i18n-config";

export async function generateStaticParams() {
    return i18n.locales.map((locale) => ({ lang: locale }));
}

export default function ApiReferencePage() {
    return (
        <div className="container mx-auto p-4 bg-white dark:bg-white text-black">
            {/* Swagger UI CSS force light mode usually, so we force background white for it */}
            <SwaggerComponent specUrl="/openapi.json" />
        </div>
    );
}
