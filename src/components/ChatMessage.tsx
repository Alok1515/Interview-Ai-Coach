"use client";

import { useState, useCallback } from "react";
import { Message } from "@/lib/types";

interface ChatMessageProps {
  message: Message;
  isLatest: boolean;
  onRegenerate?: () => void;
}

export default function ChatMessage({
  message,
  isLatest,
  onRegenerate,
}: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [message.content]);

  // Simple markdown-like rendering for code blocks
  const renderContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);

    return parts.map((part, i) => {
      if (part.startsWith("```")) {
        const lines = part.split("\n");
        const lang = lines[0].replace("```", "").trim();
        const code = lines.slice(1, -1).join("\n");

        return (
          <div key={i} className="my-3 rounded-lg overflow-hidden border border-border">
            {lang && (
              <div className="px-3 py-1.5 bg-bg-tertiary text-xs text-text-muted font-mono">
                {lang}
              </div>
            )}
            <pre className="p-3 bg-bg-primary/60 overflow-x-auto">
              <code className="text-sm font-mono text-text-primary leading-relaxed">
                {code}
              </code>
            </pre>
          </div>
        );
      }

      // Process bold, inline code, etc.
      return (
        <span key={i}>
          {part.split("\n").map((line, j) => (
            <span key={j}>
              {j > 0 && <br />}
              {renderInlineMarkdown(line)}
            </span>
          ))}
        </span>
      );
    });
  };

  const renderInlineMarkdown = (text: string) => {
    // Handle bold
    const boldParts = text.split(/(\*\*[^*]+\*\*)/g);
    return boldParts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-text-primary">
            {part.slice(2, -2)}
          </strong>
        );
      }
      // Handle inline code
      const codeParts = part.split(/(`[^`]+`)/g);
      return codeParts.map((cp, j) => {
        if (cp.startsWith("`") && cp.endsWith("`")) {
          return (
            <code
              key={`${i}-${j}`}
              className="px-1.5 py-0.5 rounded bg-bg-tertiary text-accent font-mono text-[0.85em]"
            >
              {cp.slice(1, -1)}
            </code>
          );
        }
        return <span key={`${i}-${j}`}>{cp}</span>;
      });
    });
  };

  return (
    <div
      className={`flex gap-3 py-3 ${
        isUser ? "justify-end msg-enter-right" : "justify-start msg-enter-left"
      }`}
    >
      {/* AI Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center mt-1 animate-border-glow border border-accent/20 transition-all hover:bg-accent/30 hover:scale-110">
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
      )}

      <div
        className={`group relative max-w-[85%] md:max-w-[75%] ${
          isUser ? "order-first" : ""
        }`}
      >
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed transition-all duration-300 ${
            isUser
              ? "bg-user-bubble text-white rounded-br-md hover:shadow-lg hover:shadow-accent/10"
              : "bg-ai-bubble text-text-primary rounded-bl-md border border-border/50 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
          }`}
        >
          {renderContent(message.content)}
        </div>

        {/* Action buttons */}
        <div
          className={`flex items-center gap-1 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity ${
            isUser ? "justify-end" : "justify-start"
          }`}
        >
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-2 py-1 text-[10px] text-text-muted hover:text-text-secondary rounded-md hover:bg-surface transition-all"
            title="Copy message"
          >
            {copied ? (
              <>
                <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
                  <path
                    d="M2 6.5l2.5 2.5L10 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-success"
                  />
                </svg>
                <span className="text-success">Copied</span>
              </>
            ) : (
              <>
                <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
                  <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1" />
                  <path d="M8 4V2.5A1.5 1.5 0 006.5 1h-4A1.5 1.5 0 001 2.5v4A1.5 1.5 0 002.5 8H4" stroke="currentColor" strokeWidth="1" />
                </svg>
                Copy
              </>
            )}
          </button>

          {onRegenerate && isLatest && !isUser && (
            <button
              onClick={onRegenerate}
              className="flex items-center gap-1 px-2 py-1 text-[10px] text-text-muted hover:text-text-secondary rounded-md hover:bg-surface transition-all"
              title="Regenerate response"
            >
              <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
                <path
                  d="M1.5 6a4.5 4.5 0 018.25-2.5M10.5 6a4.5 4.5 0 01-8.25 2.5"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <path d="M9.5 1v2.5H7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2.5 11V8.5H5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Regenerate
            </button>
          )}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center mt-1 transition-all hover:scale-110 hover:shadow-md hover:shadow-accent/30">
          <span className="text-xs font-bold text-white">U</span>
        </div>
      )}
    </div>
  );
}
