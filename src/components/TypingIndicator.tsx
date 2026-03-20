"use client";

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 py-3 justify-start msg-enter-left">
      {/* Animated avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center animate-pulse border border-accent/20">
        <svg width="16" height="16" fill="none" viewBox="0 0 16 16" className="animate-float-slow">
          <path
            d="M8 1L2 4.5v7L8 15l6-3.5v-7L8 1z"
            stroke="currentColor"
            strokeWidth="1.2"
            className="text-accent"
          />
          <circle cx="8" cy="8" r="2" fill="currentColor" className="text-accent" />
        </svg>
      </div>

      <div className="flex flex-col gap-1">
        {/* Typing bubble */}
        <div className="bg-ai-bubble border border-border/50 rounded-2xl rounded-bl-md px-4 py-3 animate-border-glow">
          <div className="flex items-center gap-1.5">
            <span className="typing-dot w-2 h-2 rounded-full bg-accent/70" />
            <span className="typing-dot w-2 h-2 rounded-full bg-accent/70" />
            <span className="typing-dot w-2 h-2 rounded-full bg-accent/70" />
          </div>
        </div>

        {/* Label */}
        <span className="text-[10px] text-text-muted ml-1 animate-text-glow">
          Interviewer is thinking...
        </span>
      </div>
    </div>
  );
}
