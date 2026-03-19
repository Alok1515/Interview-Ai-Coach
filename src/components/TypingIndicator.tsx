"use client";

export default function TypingIndicator() {
  return (
    <div className="animate-fade-in-up flex gap-3 py-3 justify-start">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
        <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
          <path
            d="M8 1L2 4.5v7L8 15l6-3.5v-7L8 1z"
            stroke="currentColor"
            strokeWidth="1.2"
            className="text-accent"
          />
          <circle cx="8" cy="8" r="2" fill="currentColor" className="text-accent" />
        </svg>
      </div>

      <div className="bg-ai-bubble border border-border/50 rounded-2xl rounded-bl-md px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="typing-dot w-2 h-2 rounded-full bg-text-muted" />
            <span className="typing-dot w-2 h-2 rounded-full bg-text-muted" />
            <span className="typing-dot w-2 h-2 rounded-full bg-text-muted" />
          </div>
          <span className="text-xs text-text-muted ml-1">Interviewer is typing...</span>
        </div>
      </div>
    </div>
  );
}
