"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled: boolean;
  placeholder: string;
}

// Type for browser SpeechRecognition API
interface SpeechRecognitionEvent {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent {
  error: string;
  message: string;
}

export default function ChatInput({ onSend, disabled, placeholder }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<ReturnType<typeof createRecognition> | null>(null);

  // Check browser support on mount
  useEffect(() => {
    const supported = !!(
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition)
    );
    setSpeechSupported(supported);
  }, []);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
    }
  }, [message, interimTranscript]);

  const handleSubmit = useCallback(() => {
    const trimmed = message.trim();
    if (!trimmed || disabled) return;

    // Stop listening when submitting
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setInterimTranscript("");
    }

    onSend(trimmed);
    setMessage("");
  }, [message, disabled, isListening, onSend]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const toggleListening = useCallback(() => {
    if (isListening) {
      // Stop listening
      recognitionRef.current?.stop();
      setIsListening(false);
      setInterimTranscript("");
      return;
    }

    // Start listening
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = "";
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interim += transcript;
        }
      }

      if (finalTranscript) {
        setMessage((prev) => {
          const separator = prev && !prev.endsWith(" ") ? " " : "";
          return prev + separator + finalTranscript;
        });
        setInterimTranscript("");
      } else {
        setInterimTranscript(interim);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      setInterimTranscript("");
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript("");
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, [isListening]);

  // Clean up recognition on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const displayValue = interimTranscript
    ? message + (message && !message.endsWith(" ") ? " " : "") + interimTranscript
    : message;

  return (
    <div className="relative flex flex-col gap-2">
      {/* Recording indicator */}
      {isListening && (
        <div className="flex items-center gap-2 px-3 py-1.5 animate-fade-in-up">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-error" />
          </span>
          <span className="text-xs text-error font-medium">Listening...</span>
          <span className="text-[10px] text-text-muted">Speak your answer clearly</span>
        </div>
      )}

      <div className="flex items-end gap-2">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={displayValue}
            onChange={(e) => {
              setMessage(e.target.value);
              setInterimTranscript("");
            }}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? "🎤 Listening... speak now" : placeholder}
            disabled={disabled}
            rows={1}
            className={`w-full resize-none bg-surface border rounded-xl px-4 py-3 pr-12 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:ring-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
              isListening
                ? "border-error/50 focus:border-error/50 focus:ring-error/20"
                : "border-border focus:border-accent/50 focus:ring-accent/20"
            }`}
            id="chat-input"
          />

          {/* Interim text indicator */}
          {interimTranscript && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <div className="flex gap-0.5">
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-error" />
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-error" />
                <span className="typing-dot w-1.5 h-1.5 rounded-full bg-error" />
              </div>
            </div>
          )}
        </div>

        {/* Mic button */}
        {speechSupported && (
          <button
            onClick={toggleListening}
            disabled={disabled}
            className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
              isListening
                ? "bg-error hover:bg-error/80 text-white animate-pulse"
                : "bg-surface border border-border text-text-secondary hover:text-text-primary hover:border-accent/40 hover:bg-surface-hover"
            }`}
            id="mic-button"
            aria-label={isListening ? "Stop listening" : "Start voice input"}
            title={isListening ? "Click to stop" : "Click to speak"}
          >
            {isListening ? (
              // Stop icon
              <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                <rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
            ) : (
              // Microphone icon
              <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
                <rect x="6" y="1" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.5" />
                <path d="M3 8a6 6 0 0012 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M9 14v3M6 17h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        )}

        {/* Send button */}
        <button
          onClick={handleSubmit}
          disabled={disabled || !message.trim()}
          className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent hover:bg-accent-hover text-white flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
          id="send-button"
          aria-label="Send message"
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
            <path
              d="M3 9h12M11 5l4 4-4 4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

// Helper to create recognition instance (for type inference)
function createRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  return new SpeechRecognition();
}
