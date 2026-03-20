"use client";

import { InterviewType } from "@/lib/types";

interface EmptyStateProps {
  interviewType: InterviewType;
}

export default function EmptyState({ interviewType }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center page-enter">
      {/* Animated icon container */}
      <div className="relative mb-6">
        {/* Outer spinning ring */}
        <div className="absolute -inset-4 rounded-full border border-accent/10 animate-spin-slow" />
        <div className="absolute -inset-8 rounded-full border border-accent/5 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
        
        {/* Pulsing glow behind icon */}
        <div className="absolute inset-0 rounded-2xl bg-accent/10 animate-pulse blur-xl" />
        
        {/* Icon */}
        <div className="relative w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center animate-float">
          {interviewType === "dsa" ? (
            <svg width="28" height="28" fill="none" viewBox="0 0 28 28" className="text-accent">
              <path d="M4 20l6-6 4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18 8h6v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="28" height="28" fill="none" viewBox="0 0 28 28" className="text-accent">
              <circle cx="14" cy="10" r="5" stroke="currentColor" strokeWidth="2" />
              <path d="M4 26a10 10 0 0120 0" stroke="currentColor" strokeWidth="2" />
            </svg>
          )}
        </div>
      </div>

      {/* Text with staggered animation */}
      <h2 className="stagger-item animate-fade-in-up delay-200 text-xl font-semibold text-text-primary mb-2 animate-text-glow">
        Preparing your interview...
      </h2>
      <p className="stagger-item animate-fade-in-up delay-400 text-sm text-text-secondary max-w-sm leading-relaxed">
        {interviewType === "dsa"
          ? "Your AI interviewer is getting ready to test your data structures and algorithms skills."
          : "Your AI interviewer is preparing behavioral questions to assess your soft skills."}
      </p>

      {/* Animated loading bar */}
      <div className="stagger-item animate-fade-in-up delay-500 mt-6 w-48 h-1 bg-surface rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-accent via-[#a29bfe] to-accent rounded-full animate-shimmer" style={{ width: '60%' }} />
      </div>

      {/* Bouncing dots */}
      <div className="stagger-item animate-fade-in-up delay-600 flex gap-1.5 mt-4">
        <span className="typing-dot w-2 h-2 rounded-full bg-accent/50" />
        <span className="typing-dot w-2 h-2 rounded-full bg-accent/50" />
        <span className="typing-dot w-2 h-2 rounded-full bg-accent/50" />
      </div>
    </div>
  );
}
