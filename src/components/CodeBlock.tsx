
"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CodeBlockProps {
    children: React.ReactNode;
    className?: string;
}

export default function CodeBlock({ children, className }: CodeBlockProps) {
    const [isCopied, setIsCopied] = useState(false);

    const copyToClipboard = async () => {
        let text = "";
        // MDX passes 'code' element as children. 'code' has the text string as its children.
        if (children && typeof children === 'object' && 'props' in children && (children as any).props.children) {
            text = (children as any).props.children;
        } else if (typeof children === 'string') {
            text = children;
        }

        if (!text) return;

        try {
            await navigator.clipboard.writeText(text.toString());
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy!", err);
        }
    };


    return (
        <div data-testid="code-block" className="relative group my-4 rounded-lg overflow-hidden border bg-muted">
            <button
                data-testid="copy-code-button"
                onClick={copyToClipboard}
                className="absolute top-2 right-2 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-background/80 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                aria-label="Copy to clipboard"
            >
                {isCopied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
            <pre className={`p-4 overflow-x-auto text-sm ${className || 'language-text'}`}>
                <code>{children}</code>
            </pre>
        </div>
    );
}
