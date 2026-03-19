"use client";

import { InterviewType } from "@/lib/types";

interface LandingScreenProps {
  onStartInterview: (type: InterviewType, prompt?: string) => void;
}

const suggestedPrompts = [
  "Ask me an easy array question",
  "Mock interview me for Amazon",
  "Give me a hard linked list problem",
  "Ask me about leadership principles",
];

export default function LandingScreen({ onStartInterview }: LandingScreenProps) {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="hero-orb w-[500px] h-[500px] bg-accent top-[-100px] left-[-100px]" />
      <div className="hero-orb w-[400px] h-[400px] bg-[#74b9ff] bottom-[-80px] right-[-80px]" />
      <div className="hero-orb w-[300px] h-[300px] bg-[#a29bfe] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        {/* Logo */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 mb-8 animate-pulse-glow">
          <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
            <path
              d="M16 2L4 9v14l12 7 12-7V9L16 2z"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-accent"
            />
            <circle cx="16" cy="16" r="4" fill="currentColor" className="text-accent" />
            <path d="M16 8v4M16 20v4M10 12l3.5 2M18.5 18l3.5 2M10 20l3.5-2M18.5 12l3.5-2" stroke="currentColor" strokeWidth="1" className="text-accent/60" />
          </svg>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          <span className="gradient-text">Interview Coach</span>{" "}
          <span className="text-text-primary">AI</span>
        </h1>

        <p className="text-text-secondary text-lg md:text-xl mb-12 max-w-md mx-auto leading-relaxed">
          Practice real technical interviews with AI that thinks like a FAANG interviewer
        </p>

        {/* Interview type buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <button
            onClick={() => onStartInterview("dsa")}
            className="group relative px-8 py-4 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg hover:shadow-accent/25"
            id="start-dsa"
          >
            <span className="flex items-center justify-center gap-2">
              <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
                <path d="M3 13l4-4 3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 7h3v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Start DSA Interview
            </span>
          </button>

          <button
            onClick={() => onStartInterview("behavioral")}
            className="group relative px-8 py-4 rounded-xl bg-surface border border-border hover:border-accent/40 text-text-primary font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] hover:shadow-lg hover:bg-surface-hover"
            id="start-behavioral"
          >
            <span className="flex items-center justify-center gap-2">
              <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
                <circle cx="9" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 17a6 6 0 0112 0" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              Behavioral Interview
            </span>
          </button>

          <button
            disabled
            className="relative px-8 py-4 rounded-xl bg-surface/50 border border-border/50 text-text-muted font-semibold text-sm cursor-not-allowed opacity-60"
            id="start-system-design"
          >
            <span className="flex items-center justify-center gap-2">
              <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
                <rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                <rect x="11" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                <rect x="6.5" y="11" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                <path d="M4.5 7v2a2 2 0 002 2h1M13.5 7v2a2 2 0 01-2 2h-1" stroke="currentColor" strokeWidth="1" />
              </svg>
              System Design
              <span className="text-[10px] font-normal bg-border/60 px-1.5 py-0.5 rounded-md">
                Soon
              </span>
            </span>
          </button>
        </div>

        {/* Suggested prompts */}
        <div className="space-y-3">
          <p className="text-xs text-text-muted uppercase tracking-widest font-medium">
            Or try a suggested prompt
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => {
                  const type: InterviewType = prompt.toLowerCase().includes("leadership") || prompt.toLowerCase().includes("amazon")
                    ? "behavioral"
                    : "dsa";
                  onStartInterview(type, prompt);
                }}
                className="px-4 py-2 rounded-lg bg-surface/80 border border-border text-sm text-text-secondary hover:text-text-primary hover:border-accent/30 hover:bg-surface transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-16 text-[11px] text-text-muted/60">
          Powered by AI • No data stored • Practice anytime
        </p>
      </div>
    </div>
  );
}
