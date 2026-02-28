"use client";

import { useState } from "react";
import type { GenerationResult } from "@/lib/constants";

interface ResultCardProps {
  result: GenerationResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  return (
    <div className="border border-border rounded-lg bg-surface p-6 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-muted">Task: {result.taskId}</p>
        </div>
        <span
          className={`text-xs px-2 py-1 rounded uppercase tracking-wider ${
            result.status === "complete"
              ? "bg-military-dark text-military-light"
              : result.status === "processing" || result.status === "pending"
              ? "bg-khaki-dark/20 text-khaki animate-pulse-military"
              : "bg-danger/20 text-danger"
          }`}
        >
          {result.status === "processing" || result.status === "pending"
            ? "Generating..."
            : result.status}
        </span>
      </div>

      {/* Style info */}
      <div className="bg-background rounded p-3 border border-border">
        <p className="text-xs text-muted uppercase tracking-wider">Style</p>
        <p className="text-sm text-foreground/80">{result.styleTag}</p>
      </div>

      {/* Loading state */}
      {(result.status === "pending" || result.status === "processing") && (
        <div className="bg-surface-light border border-border rounded p-6 text-center">
          <div className="flex items-center justify-center gap-2 text-khaki animate-pulse-military">
            <span className="text-lg">&#9834;</span>
            <span className="text-sm">Suno is composing your track...</span>
            <span className="text-lg">&#9834;</span>
          </div>
          <p className="text-xs text-muted mt-2">This usually takes 1-3 minutes</p>
        </div>
      )}

      {/* Error */}
      {result.status === "error" && (
        <div className="bg-danger/10 border border-danger/30 rounded p-4 text-center text-sm text-danger">
          {result.errorMessage || "Generation failed"}
        </div>
      )}

      {/* Tracks */}
      {result.status === "complete" && result.tracks.length > 0 && (
        <div className="space-y-4">
          {result.tracks.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      )}
    </div>
  );
}

function TrackCard({ track }: { track: GenerationResult["tracks"][number] }) {
  const [showLyrics, setShowLyrics] = useState(false);

  return (
    <div className="bg-background rounded-lg border border-border p-4 space-y-3">
      <div className="flex items-start gap-4">
        {track.imageUrl && (
          <img
            src={track.imageUrl}
            alt={track.title}
            className="w-16 h-16 rounded object-cover border border-border"
          />
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-[family-name:var(--font-heading)] text-khaki text-base truncate">
            {track.title}
          </h3>
          <p className="text-xs text-muted mt-1">
            {track.duration ? `${Math.round(track.duration)}s` : ""}
            {track.tags && ` — ${track.tags}`}
          </p>
        </div>
      </div>

      {/* Audio player */}
      {track.audioUrl && (
        <audio controls className="w-full" src={track.audioUrl}>
          Your browser does not support audio.
        </audio>
      )}
      {!track.audioUrl && track.streamAudioUrl && (
        <audio controls className="w-full" src={track.streamAudioUrl}>
          Your browser does not support audio.
        </audio>
      )}

      {/* Lyrics toggle */}
      {track.lyrics && track.lyrics.trim() && (
        <div>
          <button
            onClick={() => setShowLyrics(!showLyrics)}
            className="text-xs text-khaki hover:text-khaki-light uppercase tracking-wider transition-colors flex items-center gap-1"
          >
            <span>{showLyrics ? "▼" : "▶"}</span>
            <span>{showLyrics ? "Hide Lyrics" : "View Lyrics"}</span>
          </button>
          {showLyrics && (
            <div className="mt-3 bg-surface border border-border rounded p-4 max-h-80 overflow-y-auto">
              <pre className="text-sm text-foreground/80 whitespace-pre-wrap font-[family-name:var(--font-mono)] leading-relaxed">
                {track.lyrics}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
