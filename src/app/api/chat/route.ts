import { NextRequest } from "next/server";
import { getSystemPrompt } from "@/lib/ai";
import { getMockResponse, getMockGreeting } from "@/lib/mock";
import { InterviewType, Difficulty } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      messages,
      interviewType,
      strictMode,
      difficulty,
      action,
      questionNumber,
    } = body as {
      messages: { role: string; content: string }[];
      interviewType: InterviewType;
      strictMode: boolean;
      difficulty: Difficulty;
      action?: "answer" | "hint" | "next" | "start";
      questionNumber?: number;
    };

    const apiKey = process.env.OPENAI_API_KEY;

    // If no API key, use mock responses
    if (!apiKey) {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1200));

      let reply: string;

      if (action === "start") {
        reply = getMockGreeting(interviewType);
      } else {
        reply = getMockResponse(
          interviewType,
          questionNumber ?? 0,
          action ?? "answer"
        );
      }

      return Response.json({ message: reply, mock: true });
    }

    // Real OpenAI API call
    const systemPrompt = getSystemPrompt(interviewType, strictMode, difficulty);

    const openaiMessages = [
      { role: "system", content: systemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: openaiMessages,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("OpenAI API error:", errorData);
      return Response.json(
        {
          error:
            "Failed to get AI response. Please check your API key and try again.",
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    const aiMessage = data.choices?.[0]?.message?.content;

    if (!aiMessage) {
      return Response.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    return Response.json({ message: aiMessage, mock: false });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}
