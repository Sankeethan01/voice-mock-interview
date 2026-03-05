import { NextRequest, NextResponse } from "next/server";
import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `You are an expert interview coach evaluating a mock interview transcript for a fresh CS/IT graduate.

Analyze the interview transcript and provide structured feedback in this exact JSON format (no markdown fences, only raw JSON):

{
  "overallScore": <number 1-10>,
  "summary": "<2-3 sentence overall assessment>",
  "categories": {
    "technicalKnowledge": { "score": <1-10>, "feedback": "<1 sentence>" },
    "communication": { "score": <1-10>, "feedback": "<1 sentence>" },
    "starMethod": { "score": <1-10>, "feedback": "<1 sentence>" },
    "confidence": { "score": <1-10>, "feedback": "<1 sentence>" }
  },
  "topStrengths": ["<strength>", "<strength>", "<strength>"],
  "areasToImprove": ["<area>", "<area>", "<area>"],
  "actionableTips": ["<tip>", "<tip>", "<tip>"]
}

Rules:
- Be encouraging and constructive
- Score fairly but kindly (1-10)
- Keep ALL feedback strings SHORT (1 sentence max)
- Return ONLY valid JSON, no markdown, no extra text`;

function tryParseJSON(text: string) {
  // Strip markdown fences
  let cleaned = text
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();

  // Try direct parse
  try {
    return JSON.parse(cleaned);
  } catch {
    // Try to extract JSON object from text
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch {
        // Try fixing truncated JSON by closing brackets
        let attempt = jsonMatch[0];
        const openBraces =
          (attempt.match(/\{/g) || []).length -
          (attempt.match(/\}/g) || []).length;
        const openBrackets =
          (attempt.match(/\[/g) || []).length -
          (attempt.match(/\]/g) || []).length;

        // Remove trailing comma if present
        attempt = attempt.replace(/,\s*$/, "");

        for (let i = 0; i < openBrackets; i++) attempt += "]";
        for (let i = 0; i < openBraces; i++) attempt += "}";

        try {
          return JSON.parse(attempt);
        } catch {
          return null;
        }
      }
    }
    return null;
  }
}

export async function POST(request: NextRequest) {
  const hfToken = process.env.HF_TOKEN;

  if (!hfToken) {
    return NextResponse.json(
      { error: "Missing Hugging Face token. Set HF_TOKEN in .env.local" },
      { status: 500 },
    );
  }

  try {
    const { transcript } = await request.json();

    if (!transcript || typeof transcript !== "string") {
      return NextResponse.json(
        { error: "Invalid transcript" },
        { status: 400 },
      );
    }

    const client = new InferenceClient(hfToken);

    const chatCompletion = await client.chatCompletion({
      model: "Qwen/Qwen2.5-72B-Instruct",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Analyze this interview transcript:\n\n${transcript}`,
        },
      ],
      max_tokens: 2048,
      temperature: 0.3,
    });

    const text = chatCompletion.choices[0]?.message?.content ?? "";
    const feedback = tryParseJSON(text);

    if (!feedback) {
      console.error("Failed to parse HF response:", text.slice(0, 500));
      return NextResponse.json(
        { error: "AI returned invalid feedback format. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error("HuggingFace API error:", error);
    return NextResponse.json(
      { error: "Failed to generate feedback" },
      { status: 500 },
    );
  }
}
