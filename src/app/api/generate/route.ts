import { NextRequest, NextResponse } from "next/server";
import { buildSunoParams } from "@/lib/promptBuilder";
import { startGeneration, generateLyrics } from "@/lib/suno";
import type { GenerationRequest } from "@/lib/constants";

export async function POST(request: NextRequest) {
  try {
    const body: GenerationRequest = await request.json();

    if (!body.country || !body.style || !body.mood) {
      return NextResponse.json(
        { error: "Missing required fields: country, style, mood" },
        { status: 400 }
      );
    }

    const params = buildSunoParams(body);

    let lyrics = "";

    if (!body.instrumental) {
      // Step 1: Generate lyrics via Suno lyrics API
      const generatedLyrics = await generateLyrics(params.lyricsPrompt);
      lyrics = generatedLyrics || "";
    }

    // Step 2: Start music generation with the generated lyrics
    const taskId = await startGeneration({
      prompt: lyrics,
      style: params.style,
      title: params.title,
      instrumental: body.instrumental,
    });

    return NextResponse.json({
      taskId,
      prompt: params.lyricsPrompt,
      styleTag: params.style,
      status: "pending",
      tracks: [],
    });
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Generation failed" },
      { status: 500 }
    );
  }
}
