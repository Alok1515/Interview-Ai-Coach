"use client";

import { InterviewType, Difficulty } from "@/lib/types";

interface InterviewHeaderProps {
  interviewType: InterviewType;
  currentQuestion: number;
  totalQuestions: number;
  difficulty: Difficulty;
  strictMode: boolean;
  onToggleStrictMode: () => void;
  onSetDifficulty: (d: Difficulty) => void;
  onEndInterview: () => void;
}

const difficultyColors: Record<Difficulty, string> = {
  Easy: "bg-success-soft text-success border-success/20",
  Medium: "bg-warning-soft text-warning border-warning/20",
  Hard: "bg-error-soft text-error border-error/20",
};

export default function InterviewHeader({
  interviewType,
  currentQuestion,
  totalQuestions,
  difficulty,
  strictMode,
  onToggleStrictMode,
  onSetDifficulty,
  onEndInterview,
}: InterviewHeaderProps) {
  return (
    <header className="border-b border-border bg-bg-secondary/80 glass sticky top-0 z-50 animate-fade-in-down">
      <div className="max-w-5xl mx-auto px-4 py-3 md:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Logo + type */}
          <div className="flex items-center gap-3">
            <button
              onClick={onEndInterview}
              className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-all hover:-translate-x-0.5"
              aria-label="Back"
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
                <path d="M12 3L6 9l6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="w-px h-6 bg-border" />

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center animate-pulse-glow">
                {interviewType === "dsa" ? (
                  <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                    <path d="M2 10l3-3 2 2 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent" />
                  </svg>
                ) : (
                  <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                    <circle cx="7" cy="5" r="3" stroke="currentColor" strokeWidth="1.2" className="text-accent" />
                    <path d="M2 13a5 5 0 0110 0" stroke="currentColor" strokeWidth="1.2" className="text-accent" />
                  </svg>
                )}
              </div>
              <div>
                <h1 className="text-sm font-semibold text-text-primary leading-tight">
                  {interviewType === "dsa" ? "DSA Interview" : "Behavioral Interview"}
                </h1>
                <p className="text-[10px] text-text-muted">
                  Question {currentQuestion} of {totalQuestions}
                </p>
              </div>
            </div>
          </div>

          {/* Center: Progress */}
          <div className="hidden md:flex items-center gap-2">
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-700 ease-out ${
                  i < currentQuestion
                    ? "w-10 bg-accent shadow-sm shadow-accent/30"
                    : i === currentQuestion
                    ? "w-10 bg-accent/40 animate-pulse"
                    : "w-4 bg-border"
                }`}
              />
            ))}
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-2">
            {/* Difficulty */}
            <div className="hidden sm:flex items-center gap-1">
              {(["Easy", "Medium", "Hard"] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  onClick={() => onSetDifficulty(d)}
                  className={`px-2.5 py-1 text-[10px] font-semibold rounded-md border transition-all duration-300 hover:scale-105 active:scale-95 ${
                    difficulty === d
                      ? `${difficultyColors[d]} shadow-sm`
                      : "text-text-muted border-transparent hover:text-text-secondary"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="w-px h-6 bg-border hidden sm:block" />

            {/* Strict mode toggle */}
            <button
              onClick={onToggleStrictMode}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-semibold rounded-lg transition-all border ${
                strictMode
                  ? "bg-error-soft text-error border-error/20"
                  : "bg-surface text-text-muted border-border hover:text-text-secondary"
              }`}
              title={strictMode ? "Strict Mode ON" : "Strict Mode OFF"}
            >
              <div className={`w-6 h-3.5 rounded-full relative transition-colors ${
                strictMode ? "bg-error/40" : "bg-border"
              }`}>
                <div className={`absolute top-0.5 w-2.5 h-2.5 rounded-full transition-all ${
                  strictMode ? "right-0.5 bg-error" : "left-0.5 bg-text-muted"
                }`} />
              </div>
              <span className="hidden sm:inline">Strict</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
