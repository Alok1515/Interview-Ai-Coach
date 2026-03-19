"use client";

import { useState } from "react";
import { InterviewType } from "@/lib/types";
import LandingScreen from "@/components/LandingScreen";
import ChatInterface from "@/components/ChatInterface";

export default function Home() {
  const [activeInterview, setActiveInterview] = useState<{
    type: InterviewType;
    prompt?: string;
  } | null>(null);

  const handleStartInterview = (type: InterviewType, prompt?: string) => {
    setActiveInterview({ type, prompt });
  };

  const handleEndInterview = () => {
    setActiveInterview(null);
  };

  if (activeInterview) {
    return (
      <ChatInterface
        key={`${activeInterview.type}-${Date.now()}`}
        interviewType={activeInterview.type}
        onEndInterview={handleEndInterview}
        initialPrompt={activeInterview.prompt}
      />
    );
  }

  return <LandingScreen onStartInterview={handleStartInterview} />;
}
