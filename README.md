# 🎯 Interview Coach AI

> An AI-powered interview simulator that helps you practice real technical interviews — not a chatbot, but a strict, helpful interviewer that thinks like a top-tier engineer.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss)
![OpenRouter](https://img.shields.io/badge/OpenRouter-GPT_5.4_Mini-green)

---

## 🧠 Why I Built This

I love **problem solving**. There's something deeply satisfying about breaking down a complex algorithm into clean, elegant steps — that moment when it clicks, and a brute-force O(n²) solution transforms into an O(n) one using the right data structure.

DSA (Data Structures & Algorithms) isn't just interview prep for me — it's how I sharpen my thinking. I built Interview Coach AI around DSA interviews because I believe the best way to get better at problem solving is **deliberate practice with real-time feedback**. Most people study solutions passively, but in an actual interview, I realized I needed to:

- **Think out loud** and articulate my approach clearly
- **Handle follow-up questions** that probe the edges of my understanding
- **Optimize on the fly** when the interviewer pushes for a better solution
- **Stay calm under pressure** while being evaluated

I wanted a tool that recreates that pressure in a safe, repeatable environment. Instead of waiting weeks for a real interview to practice, I can now run 10 mock interviews in a single evening — each with a unique question, real-time hints, and honest feedback from an AI that's prompted to behave like a strict but fair interviewer.

I added the behavioral interview mode as a natural extension — because I've seen even the best problem solvers fail interviews when they can't communicate their past experiences clearly.

---

## 🚀 How It Works

### Architecture Overview

```
┌──────────────────────────────────────────────────┐
│                   Browser (Client)                │
│                                                    │
│  ┌─────────────┐    ┌──────────────────────────┐  │
│  │ Landing Page │───▶│    Chat Interface         │  │
│  │             │    │  ┌─────────┐ ┌─────────┐  │  │
│  │ • DSA       │    │  │ Messages│ │ Voice   │  │  │
│  │ • Behavioral│    │  │ Panel   │ │ Input 🎤│  │  │
│  │ • Prompts   │    │  └─────────┘ └─────────┘  │  │
│  └─────────────┘    └──────────────────────────┘  │
│                              │                     │
└──────────────────────────────┼─────────────────────┘
                               │ HTTP POST
                               ▼
┌──────────────────────────────────────────────────┐
│              Next.js API Route (/api/chat)        │
│                                                    │
│  • Receives messages + interview context           │
│  • Builds system prompt (strict interviewer)       │
│  • Sends to OpenRouter API                         │
│  • Returns AI response (with retry + fallback)     │
└──────────────────────────────┬─────────────────────┘
                               │
                               ▼
┌──────────────────────────────────────────────────┐
│           OpenRouter API (openai/gpt-5.4-mini)    │
│                                                    │
│  • Processes the conversation context              │
│  • Generates unique interview questions            │
│  • Provides contextual hints & feedback            │
│  • Adapts to difficulty (Easy/Medium/Hard)         │
└──────────────────────────────────────────────────┘
```

### Step-by-Step Flow

1. **Landing Page** → You pick an interview type (DSA or Behavioral) or use a suggested prompt like _"Ask me an easy array question"_.

2. **Interview Starts** → The AI immediately sends you a technical question, formatted with examples, constraints, and complexity expectations. Each question is unique — you won't get the same one twice.

3. **You Answer** → Type your approach in the text box, or click the **🎤 microphone button** to speak your answer out loud (speech-to-text). This mimics how real interviews work — you explain your thought process verbally.

4. **AI Evaluates** → The interviewer analyzes your answer and responds with:
   - Follow-up questions to test edge cases
   - Corrections if your approach has bugs
   - Complexity analysis of your solution
   - Encouragement when you're on the right track

5. **Get Hints** → Stuck? Click **💡 Hint** to get a nudge in the right direction — the AI gives progressive hints, not full solutions.

6. **Move Forward** → Click **→ Next Question** to advance through a 3-question interview session.

7. **Adjust Difficulty** → Switch between Easy, Medium, and Hard in real-time. Toggle **Strict Mode** for tougher, more critical feedback.

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🤖 **Real AI Interviewer** | Powered by GPT-5.4-mini via OpenRouter — not canned responses |
| 🎤 **Voice Input** | Speak your answers using browser Speech Recognition API |
| 📊 **Difficulty Levels** | Easy, Medium, Hard — adjustable mid-interview |
| 🔥 **Strict Mode** | Toggle harsh, no-nonsense interviewer feedback |
| 💡 **Progressive Hints** | Context-aware hints that guide without giving away the answer |
| 🎨 **Premium Dark UI** | Glassmorphism, animated gradients, floating particles |
| ⚡ **Real-time Streaming** | Smooth typing indicators and message animations |
| 🔄 **Regenerate** | Don't like a question? Regenerate for a new one |
| 📋 **Copy Messages** | One-click copy for any message |
| 🛡️ **Mock Fallback** | Works even without an API key (uses smart mock responses) |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 16** (App Router) | Full-stack React framework with server-side rendering |
| **TypeScript** | Type-safe development |
| **Tailwind CSS 4** | Utility-first styling with custom theme tokens |
| **OpenRouter API** | AI model gateway (using `openai/gpt-5.4-mini`) |
| **Web Speech API** | Browser-native speech-to-text for voice input |
| **CSS Animations** | 15+ custom keyframe animations for premium feel |

---

## 📂 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts            # API endpoint — talks to OpenRouter
│   ├── globals.css                  # Design system + animations
│   ├── layout.tsx                   # Root layout with metadata
│   └── page.tsx                     # Main page — routes between screens
├── components/
│   ├── ChatInput.tsx                # Text input + voice recording
│   ├── ChatInterface.tsx            # Main chat orchestrator
│   ├── ChatMessage.tsx              # Individual message bubbles
│   ├── EmptyState.tsx               # Loading state with animations
│   ├── InterviewHeader.tsx          # Header with progress + controls
│   ├── LandingScreen.tsx            # Landing page with animations
│   └── TypingIndicator.tsx          # "Interviewer is thinking..." 
├── lib/
│   ├── ai.ts                        # Mock AI responses + utilities
│   └── types.ts                     # TypeScript interfaces
└── types/
    └── speech.d.ts                  # Web Speech API type declarations
```

---

## 🏃‍♂️ Getting Started

### Prerequisites

- **Node.js** 18+ installed
- An **OpenRouter API key** ([get one here](https://openrouter.ai/keys))

### Installation

```bash
# Clone the repository
git clone https://github.com/Alok1515/Interview-Ai-Coach.git
cd Interview-Ai-Coach

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
OPENROUTER_API_KEY=sk-or-v1-your-key-here
OPENROUTER_MODEL=openai/gpt-5.4-mini
```

> **Note:** The app works without an API key too — it falls back to intelligent mock responses for testing.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start practicing!

---

## 🎨 Design Philosophy

The UI was designed to feel **premium and immersive**, not like a typical chatbot:

- **Dark theme** with carefully chosen HSL colors — no generic blacks
- **Glassmorphism** on headers and input areas for depth
- **Animated background** with drifting orbs, floating particles, and spinning rings
- **Staggered entrance animations** — elements reveal one by one on page load
- **Directional message animations** — AI slides in from left, you from right
- **Micro-interactions** everywhere — hover lifts, button ripples, glowing borders
- **Voice input indicator** with pulsing red dot and real-time transcription

The goal is to make interview practice feel engaging, not stressful.

---

## 🗺️ Roadmap

- [x] DSA Interview mode
- [x] Behavioral Interview mode
- [x] Voice input (speech-to-text)
- [x] Difficulty levels + Strict mode
- [x] Progressive hints
- [ ] System Design interview mode
- [ ] Code editor with syntax highlighting
- [ ] Text-to-Speech (AI speaks questions aloud)
- [ ] Interview history & performance tracking
- [ ] Deploy to Vercel

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <strong>Alok Kumar</strong> — because the best way to crack interviews is to practice like they're real.
</p>
