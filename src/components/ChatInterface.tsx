"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Message, InterviewType, Difficulty, InterviewState } from "@/lib/types";
import { generateId } from "@/lib/ai";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import InterviewHeader from "@/components/InterviewHeader";
import EmptyState from "@/components/EmptyState";

interface ChatInterfaceProps {
  interviewType: InterviewType;
  onEndInterview: () => void;
  initialPrompt?: string;
}

export default function ChatInterface({
  interviewType,
  onEndInterview,
  initialPrompt,
}: ChatInterfaceProps) {
  const [state, setState] = useState<InterviewState>({
    type: interviewType,
    isActive: true,
    strictMode: false,
    currentQuestion: 1,
    totalQuestions: 3,
    difficulty: "Medium",
    messages: [],
    isLoading: false,
    error: null,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [state.messages, state.isLoading, scrollToBottom]);

  const sendToAPI = useCallback(
    async (
      messages: { role: string; content: string }[],
      action: "start" | "answer" | "hint" | "next"
    ): Promise<string> => {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages,
          interviewType: state.type,
          strictMode: state.strictMode,
          difficulty: state.difficulty,
          action,
          questionNumber: state.currentQuestion - 1,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || "Failed to get response");
      }

      return data.message;
    },
    [state.type, state.strictMode, state.difficulty, state.currentQuestion]
  );

  // Start interview
  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    const startInterview = async () => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      try {
        const startMessages = initialPrompt
          ? [{ role: "user", content: initialPrompt }]
          : [];

        const reply = await sendToAPI(startMessages, "start");

        const newMessages: Message[] = [];

        if (initialPrompt) {
          newMessages.push({
            id: generateId(),
            role: "user",
            content: initialPrompt,
            timestamp: new Date(),
          });
        }

        newMessages.push({
          id: generateId(),
          role: "assistant",
          content: reply,
          timestamp: new Date(),
        });

        setState((prev) => ({
          ...prev,
          messages: newMessages,
          isLoading: false,
        }));
      } catch {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: "Failed to start the interview. Please try again.",
        }));
      }
    };

    startInterview();
  }, [initialPrompt, sendToAPI]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: generateId(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    try {
      const apiMessages = [
        ...state.messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content },
      ];

      const reply = await sendToAPI(apiMessages, "answer");

      const aiMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, aiMessage],
        isLoading: false,
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Failed to get response. Please try again.",
      }));
    }
  };

  const handleHint = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const apiMessages = [
        ...state.messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: "Can you give me a hint?" },
      ];

      const reply = await sendToAPI(apiMessages, "hint");

      const hintRequest: Message = {
        id: generateId(),
        role: "user",
        content: "Can you give me a hint?",
        timestamp: new Date(),
      };

      const aiMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, hintRequest, aiMessage],
        isLoading: false,
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Failed to get hint.",
      }));
    }
  };

  const handleNextQuestion = async () => {
    if (state.currentQuestion >= state.totalQuestions) {
      const endMessage: Message = {
        id: generateId(),
        role: "assistant",
        content:
          "🎉 **Great job!** You've completed all the questions in this interview session.\n\nHere's a quick summary:\n- You tackled all 3 questions\n- Keep practicing to improve your speed and accuracy\n- Remember: the key to acing technical interviews is consistent practice\n\nFeel free to start a new session anytime!",
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, endMessage],
        isActive: false,
      }));
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const apiMessages = [
        ...state.messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: "Let's move to the next question." },
      ];

      const reply = await sendToAPI(apiMessages, "next");

      const nextRequest: Message = {
        id: generateId(),
        role: "user",
        content: "Let's move to the next question.",
        timestamp: new Date(),
      };

      const aiMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, nextRequest, aiMessage],
        currentQuestion: prev.currentQuestion + 1,
        isLoading: false,
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Failed to get next question.",
      }));
    }
  };

  const handleRegenerate = async () => {
    // Remove last AI message and regenerate
    const lastUserMsgIndex = [...state.messages]
      .reverse()
      .findIndex((m) => m.role === "user");

    if (lastUserMsgIndex === -1) return;

    const actualIndex = state.messages.length - 1 - lastUserMsgIndex;
    const messagesUpToLastUser = state.messages.slice(0, actualIndex + 1);

    setState((prev) => ({
      ...prev,
      messages: messagesUpToLastUser,
      isLoading: true,
      error: null,
    }));

    try {
      const apiMessages = messagesUpToLastUser.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const reply = await sendToAPI(apiMessages, "answer");

      const aiMessage: Message = {
        id: generateId(),
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, aiMessage],
        isLoading: false,
      }));
    } catch {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Failed to regenerate response.",
      }));
    }
  };

  const handleRetry = () => {
    setState((prev) => ({ ...prev, error: null }));
    if (state.messages.length === 0) {
      hasStarted.current = false;
      setState((prev) => ({ ...prev, isLoading: false }));
      // Re-trigger the start effect
      setTimeout(() => {
        hasStarted.current = false;
        setState((prev) => ({ ...prev }));
      }, 0);
    }
  };

  const toggleStrictMode = () => {
    setState((prev) => ({ ...prev, strictMode: !prev.strictMode }));
  };

  const setDifficulty = (d: Difficulty) => {
    setState((prev) => ({ ...prev, difficulty: d }));
  };

  return (
    <div className="flex flex-col h-screen bg-bg-primary page-enter">
      {/* Header */}
      <InterviewHeader
        interviewType={state.type}
        currentQuestion={state.currentQuestion}
        totalQuestions={state.totalQuestions}
        difficulty={state.difficulty}
        strictMode={state.strictMode}
        onToggleStrictMode={toggleStrictMode}
        onSetDifficulty={setDifficulty}
        onEndInterview={onEndInterview}
      />

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-8 lg:px-16">
        <div className="max-w-3xl mx-auto space-y-1">
          {state.messages.length === 0 && !state.isLoading && (
            <EmptyState interviewType={state.type} />
          )}

          {state.messages.map((message, index) => (
            <ChatMessage
              key={message.id}
              message={message}
              isLatest={index === state.messages.length - 1}
              onRegenerate={
                message.role === "assistant" &&
                index === state.messages.length - 1
                  ? handleRegenerate
                  : undefined
              }
            />
          ))}

          {state.isLoading && <TypingIndicator />}

          {state.error && (
            <div className="animate-fade-in-up flex items-center gap-3 p-4 rounded-xl bg-error-soft border border-error/20 max-w-lg">
              <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" className="text-error" />
                <path d="M10 6v5M10 13.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-error" />
              </svg>
              <span className="text-sm text-error flex-1">{state.error}</span>
              <button
                onClick={handleRetry}
                className="text-xs font-medium text-error hover:text-white transition-colors px-3 py-1.5 rounded-lg bg-error/10 hover:bg-error/20"
              >
                Retry
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input + Action buttons */}
      <div className="border-t border-border bg-bg-secondary/50 glass animate-slide-up">
        <div className="max-w-3xl mx-auto px-4 py-3 md:px-8">
          {/* Action buttons */}
          {state.isActive && state.messages.length > 0 && (
            <div className="flex gap-2 mb-3 flex-wrap animate-fade-in-up">
              <button
                onClick={handleHint}
                disabled={state.isLoading}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-warning-soft text-warning border border-warning/20 hover:bg-warning/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover-lift hover:shadow-md hover:shadow-warning/10 active:scale-95"
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                  <path d="M7 1a4.5 4.5 0 00-1.5 8.74V11a1 1 0 001 1h1a1 1 0 001-1V9.74A4.5 4.5 0 007 1z" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M5.5 13h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                Hint
              </button>
              <button
                onClick={handleNextQuestion}
                disabled={state.isLoading}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-success-soft text-success border border-success/20 hover:bg-success/20 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover-lift hover:shadow-md hover:shadow-success/10 active:scale-95"
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                  <path d="M1 7h12M9 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Next Question
              </button>
              <button
                onClick={onEndInterview}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-error-soft text-error border border-error/20 hover:bg-error/20 transition-all ml-auto hover-lift hover:shadow-md hover:shadow-error/10 active:scale-95"
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                  <rect x="2" y="2" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                End Interview
              </button>
            </div>
          )}

          <ChatInput
            onSend={handleSendMessage}
            disabled={state.isLoading || !state.isActive}
            placeholder={
              !state.isActive
                ? "Interview ended. Start a new one!"
                : state.isLoading
                ? "Waiting for response..."
                : "Type your answer..."
            }
          />
        </div>
      </div>
    </div>
  );
}
