"use client";

import { InterviewType } from "@/lib/types";

interface EmptyStateProps {
  interviewType: InterviewType;
}

export default function EmptyState({ interviewType }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
      <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 animate-float">
        {interviewType === "dsa" ? (
          <svg width="28" height="28" fill="none" viewBox="0 0 28 28">
            <path
              d="M4 20l6-6 4 4 10-10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
            />
            <path
              d="M18 8h6v6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
            />
          </svg>
        ) : (
          <svg width="28" height="28" fill="none" viewBox="0 0 28 28">
            <circle cx="14" cy="10" r="5" stroke="currentColor" strokeWidth="2" className="text-accent" />
            <path d="M4 26a10 10 0 0120 0" stroke="currentColor" strokeWidth="2" className="text-accent" />
          </svg>
        )}
      </div>

      <h2 className="text-lg font-semibold text-text-primary mb-2">
        Preparing your interview...
      </h2>
      <p className="text-sm text-text-muted text-center max-w-sm">
        {interviewType === "dsa"
          ? "Your AI interviewer is getting ready to test your data structures and algorithms skills."
          : "Your AI interviewer is preparing behavioral questions to evaluate your leadership and problem-solving."}
      </p>

      <div className="mt-8 flex gap-2">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse [animation-delay:200ms]" />
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse [animation-delay:400ms]" />
      </div>
    </div>
  );
}
