import { NextRequest, NextResponse } from "next/server";
import { pollTask } from "@/lib/suno";
import type { GenerationResult } from "@/lib/constants";

export async function GET(request: NextRequest) {
  const taskId = request.nextUrl.searchParams.get("taskId");

  if (!taskId) {
    return NextResponse.json({ error: "Missing taskId" }, { status: 400 });
  }

  try {
    const data = await pollTask(taskId);

    const FAILED_STATUSES = [
      "CREATE_TASK_FAILED",
      "GENERATE_AUDIO_FAILED",
      "CALLBACK_EXCEPTION",
      "SENSITIVE_WORD_ERROR",
    ];

    let status: GenerationResult["status"];
    if (data.status === "SUCCESS") {
      status = "complete";
    } else if (FAILED_STATUSES.includes(data.status)) {
      status = "error";
    } else {
      status = "processing";
    }

    const tracks = data.response?.sunoData?.map((t) => ({
      id: t.id,
      title: t.title,
      audioUrl: t.audioUrl,
      streamAudioUrl: t.streamAudioUrl,
      imageUrl: t.imageUrl,
      duration: t.duration,
      tags: t.tags,
      lyrics: t.prompt || "",
    })) ?? [];

    return NextResponse.json({
      taskId: data.taskId,
      status,
      tracks,
      errorMessage: data.errorMessage,
    });
  } catch (error) {
    console.error("Poll error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Polling failed" },
      { status: 500 }
    );
  }
}
