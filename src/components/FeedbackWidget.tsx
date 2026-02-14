
"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function FeedbackWidget() {
    const [feedback, setFeedback] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!feedback.trim()) return;
        // Simulate submission
        setTimeout(() => {
            setSubmitted(true);
            setFeedback("");
        }, 500);
    };

    if (submitted) {
        return (
            <div data-testid="feedback-success-message" className="p-4 mt-8 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600">
                <p className="font-medium">Thank you for your feedback!</p>
            </div>
        );
    }

    return (
        <div data-testid="feedback-widget" className="mt-12 pt-8 border-t">
            <h3 className="text-lg font-semibold mb-4">Was this page helpful?</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
                <textarea
                    data-testid="feedback-input"
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Share your feedback..."
                    className="w-full h-24 p-3 rounded-md border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                />
                <button
                    type="submit"
                    data-testid="feedback-submit"
                    className="self-end px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                    Submit Feedback <Send className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
}
