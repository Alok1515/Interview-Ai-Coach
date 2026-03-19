// Mock AI responses for when no OpenAI API key is configured

const dsaQuestions = [
  {
    greeting: "Hello! Welcome to your DSA interview. I'll be your interviewer today. Let's get started.",
    question:
      "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nExample:\n```\nInput: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]\n```\n\nHow would you approach this problem?",
  },
  {
    question:
      "Given a string `s`, find the length of the longest substring without repeating characters.\n\nExample:\n```\nInput: s = \"abcabcbb\"\nOutput: 3 (\"abc\")\n```\n\nWhat's your approach?",
  },
  {
    question:
      "You are given the head of a singly linked list. Determine if the linked list has a cycle in it.\n\nCan you solve this in O(1) space complexity? Walk me through your thought process.",
  },
];

const dsaFeedback = [
  "Good thinking! You're on the right track with the brute force approach. However, can you optimize this? Think about what data structure would let you look up values in O(1) time. 🤔",
  "Nice work considering the edge cases. Your solution has a time complexity of O(n) which is optimal. Let's move on to the next question.",
  "I see where you're going with this. Consider the trade-off between time and space complexity here. A hash map approach would give us O(n) time but O(n) space. Is there a way to do better?",
  "That's a solid approach! Your analysis of the time complexity is correct. The sliding window technique is exactly what we're looking for here.",
  "Interesting approach. Let me push back a bit — what happens when the input is empty? Always consider edge cases. Now, let's discuss the optimal solution.",
];

const behavioralQuestions = [
  {
    greeting: "Welcome! I'll be conducting your behavioral interview today. We'll focus on leadership principles and real-world scenarios.",
    question:
      "Tell me about a time when you had to make a difficult technical decision with incomplete information. What was the situation, what did you do, and what was the outcome?",
  },
  {
    question:
      "Describe a situation where you disagreed with a teammate or manager about a technical approach. How did you handle it?",
  },
  {
    question:
      "Tell me about a project where you had to learn a completely new technology or domain quickly. How did you approach it?",
  },
];

const behavioralFeedback = [
  "Thank you for sharing that. I appreciate the specific example. However, I'd like you to dig deeper — what specifically was the data you had vs. what was missing? And how did you weigh the risks?",
  "Good example. I like that you mentioned the outcome. Could you tell me more about what you personally contributed vs. what the team did? I want to understand your individual impact.",
  "That's a solid answer using the STAR method. Your situation was clear, and the actions you took were well-explained. Let's move to the next question.",
];

const hintResponses = [
  "💡 **Hint:** Think about using a hash map to store values you've seen so far. For each element, check if `target - current` exists in the map.",
  "💡 **Hint:** Consider a sliding window approach. Maintain a set of characters in the current window, and when you find a repeat, shrink the window from the left.",
  "💡 **Hint:** Think about the two-pointer technique. What happens if one pointer moves twice as fast as the other?",
];

export function getMockResponse(
  type: "dsa" | "behavioral",
  questionNumber: number,
  action: "answer" | "hint" | "next"
): string {
  const questions = type === "dsa" ? dsaQuestions : behavioralQuestions;
  const feedback = type === "dsa" ? dsaFeedback : behavioralFeedback;

  if (action === "hint") {
    return hintResponses[questionNumber % hintResponses.length];
  }

  if (action === "next") {
    const nextQ = questions[(questionNumber + 1) % questions.length];
    return `Great, let's move on to the next question.\n\n${nextQ.question}`;
  }

  // Normal answer response
  const feedbackMsg = feedback[questionNumber % feedback.length];
  return feedbackMsg;
}

export function getMockGreeting(type: "dsa" | "behavioral"): string {
  const questions = type === "dsa" ? dsaQuestions : behavioralQuestions;
  const first = questions[0];
  return `${first.greeting}\n\n${first.question}`;
}
