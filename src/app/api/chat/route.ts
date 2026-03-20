import { NextRequest } from "next/server";
import { getSystemPrompt } from "@/lib/ai";
import { getMockResponse, getMockGreeting } from "@/lib/mock";
import { InterviewType, Difficulty } from "@/lib/types";

// Retry helper with exponential backoff for rate limiting
async function fetchWithRetry(
  url: string,
  options: RequestInit,
  maxRetries = 2
): Promise<Response> {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const response = await fetch(url, options);

    if (response.status === 429 && attempt < maxRetries) {
      const delay = Math.pow(2, attempt + 1) * 1000;
      console.log(
        `Rate limited (429). Retrying in ${delay / 1000}s... (attempt ${attempt + 1}/${maxRetries})`
      );
      await new Promise((resolve) => setTimeout(resolve, delay));
      continue;
    }

    return response;
  }

  return fetch(url, options);
}

function getMockFallback(
  interviewType: InterviewType,
  action: string | undefined,
  questionNumber: number | undefined
): Response {
  let reply: string;

  if (action === "start") {
    reply = getMockGreeting(interviewType);
  } else {
    reply = getMockResponse(
      interviewType,
      questionNumber ?? 0,
      (action as "answer" | "hint" | "next") ?? "answer"
    );
  }

  return Response.json({ message: reply, mock: true });
}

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

    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL || "openai/gpt-5.4-mini";

    // If no API key, use mock responses
    if (!apiKey) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      return getMockFallback(interviewType, action, questionNumber);
    }

    // Build system prompt
    const systemPrompt = getSystemPrompt(interviewType, strictMode, difficulty);

    // Build OpenAI-compatible message format
    const openRouterMessages: { role: string; content: string }[] = [
      { role: "system", content: systemPrompt },
      ...messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    // If it's a "start" action with no user messages, add a trigger
    if (action === "start" && messages.length === 0) {
      openRouterMessages.push({
        role: "user",
        content: "Start the interview. Greet me and ask the first question.",
      });
    }

    const response = await fetchWithRetry(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Interview Coach AI",
        },
        body: JSON.stringify({
          model,
          messages: openRouterMessages,
          temperature: 0.7,
          max_tokens: 1024,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("OpenRouter API error:", response.status, errorData);

      // Fall back to mock responses on failure
      if (response.status === 429 || response.status >= 500) {
        console.log("OpenRouter unavailable. Falling back to mock responses.");
        await new Promise((resolve) => setTimeout(resolve, 500));
        return getMockFallback(interviewType, action, questionNumber);
      }

      return Response.json(
        {
          error:
            response.status === 401
              ? "Invalid API key. Please check your OpenRouter API key."
              : "Failed to get AI response. Please try again.",
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    const aiMessage = data.choices?.[0]?.message?.content;

    if (!aiMessage) {
      console.error("Unexpected OpenRouter response:", JSON.stringify(data));
      return Response.json({ error: "No response from AI" }, { status: 500 });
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
