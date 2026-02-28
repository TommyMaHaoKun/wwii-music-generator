const SUNO_API_BASE = "https://api.sunoapi.org/api/v1";
const SUNO_API_KEY = process.env.SUNO_API_KEY || "";

interface SunoGenerateResponse {
  code: number;
  msg: string;
  data: {
    taskId: string;
  };
}

export interface SunoTrack {
  id: string;
  audioUrl: string;
  streamAudioUrl: string;
  imageUrl: string;
  prompt: string;
  modelName: string;
  title: string;
  tags: string;
  createTime: string;
  duration: number;
}

export interface SunoTaskResponse {
  code: number;
  msg: string;
  data: {
    taskId: string;
    response: {
      taskId: string;
      sunoData: SunoTrack[];
    } | null;
    status: "PENDING" | "TEXT_SUCCESS" | "FIRST_SUCCESS" | "SUCCESS" | "CREATE_TASK_FAILED" | "GENERATE_AUDIO_FAILED" | "CALLBACK_EXCEPTION" | "SENSITIVE_WORD_ERROR";
    errorMessage: string | null;
  };
}

interface SunoLyricsResponse {
  code: number;
  msg: string;
  data: {
    taskId: string;
  };
}

interface SunoLyricsTaskResponse {
  code: number;
  msg: string;
  data: {
    taskId: string;
    response: {
      data: Array<{
        text: string;
        title: string;
        status: string;
      }>;
    } | null;
    status: "PENDING" | "SUCCESS" | "CREATE_TASK_FAILED" | "GENERATE_LYRICS_FAILED" | "CALLBACK_EXCEPTION" | "SENSITIVE_WORD_ERROR";
    errorMessage: string | null;
  };
}

// ── Lyrics generation ──

export async function startLyricsGeneration(prompt: string): Promise<string> {
  const response = await fetch(`${SUNO_API_BASE}/lyrics`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SUNO_API_KEY}`,
    },
    body: JSON.stringify({
      prompt,
      callBackUrl: "https://localhost/callback",
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Suno lyrics API error ${response.status}: ${text}`);
  }

  const data: SunoLyricsResponse = await response.json();
  if (data.code !== 200) {
    throw new Error(`Suno lyrics API error: ${data.msg}`);
  }

  return data.data.taskId;
}

export async function pollLyricsTask(taskId: string): Promise<SunoLyricsTaskResponse["data"]> {
  const response = await fetch(
    `${SUNO_API_BASE}/lyrics/record-info?taskId=${encodeURIComponent(taskId)}`,
    {
      headers: {
        Authorization: `Bearer ${SUNO_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Suno lyrics poll error ${response.status}: ${text}`);
  }

  const data: SunoLyricsTaskResponse = await response.json();
  if (data.code !== 200) {
    throw new Error(`Suno lyrics poll error: ${data.msg}`);
  }

  return data.data;
}

/**
 * Generate lyrics and wait for completion (polls every 3s, max 60s).
 * Returns the lyrics text, or null if it fails/times out.
 */
export async function generateLyrics(prompt: string): Promise<string | null> {
  const taskId = await startLyricsGeneration(prompt);

  const maxAttempts = 20;
  for (let i = 0; i < maxAttempts; i++) {
    await new Promise((r) => setTimeout(r, 3000));
    const data = await pollLyricsTask(taskId);

    if (data.status === "SUCCESS") {
      const first = data.response?.data?.[0];
      if (first?.text) return first.text;
      return null;
    }

    if (data.status !== "PENDING") {
      console.error("Lyrics generation failed:", data.status, data.errorMessage);
      return null;
    }
  }

  console.error("Lyrics generation timed out");
  return null;
}

// ── Music generation ──

interface GenerateParams {
  prompt: string;
  style: string;
  title: string;
  instrumental: boolean;
}

export async function startGeneration(params: GenerateParams): Promise<string> {
  const body = {
    prompt: params.instrumental ? "" : params.prompt,
    style: params.style,
    title: params.title,
    customMode: true,
    instrumental: params.instrumental,
    model: "V5",
    callBackUrl: "https://localhost/callback",
  };

  const response = await fetch(`${SUNO_API_BASE}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SUNO_API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Suno API error ${response.status}: ${text}`);
  }

  const data: SunoGenerateResponse = await response.json();

  if (data.code !== 200) {
    throw new Error(`Suno API error: ${data.msg}`);
  }

  return data.data.taskId;
}

export async function pollTask(taskId: string): Promise<SunoTaskResponse["data"]> {
  const response = await fetch(
    `${SUNO_API_BASE}/generate/record-info?taskId=${encodeURIComponent(taskId)}`,
    {
      headers: {
        Authorization: `Bearer ${SUNO_API_KEY}`,
      },
    }
  );

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Suno poll error ${response.status}: ${text}`);
  }

  const data: SunoTaskResponse = await response.json();

  if (data.code !== 200) {
    throw new Error(`Suno poll error: ${data.msg}`);
  }

  return data.data;
}
