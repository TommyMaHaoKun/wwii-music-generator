"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import CountrySelector from "./CountrySelector";
import StyleSelector from "./StyleSelector";
import MoodSelector from "./MoodSelector";
import ResultCard from "./ResultCard";
import type { GenerationResult } from "@/lib/constants";

const STORAGE_KEY = "wwii-music-results";

function loadResults(): GenerationResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveResults(results: GenerationResult[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
  } catch {
    // Storage full or unavailable
  }
}

export default function GeneratorForm() {
  const [country, setCountry] = useState("");
  const [style, setStyle] = useState("");
  const [mood, setMood] = useState("");
  const [instrumental, setInstrumental] = useState(false);
  const [customPrompt, setCustomPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<GenerationResult[]>([]);
  const pollTimers = useRef<Map<string, ReturnType<typeof setInterval>>>(new Map());

  // Load saved results on mount
  useEffect(() => {
    const saved = loadResults();
    if (saved.length > 0) {
      setResults(saved);
    }
  }, []);

  // Save to localStorage whenever results change (skip initial empty state)
  const hasMounted = useRef(false);
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    saveResults(results);
  }, [results]);

  // Resume polling for any in-progress tasks on mount
  useEffect(() => {
    const saved = loadResults();
    for (const r of saved) {
      if (r.status === "pending" || r.status === "processing") {
        startPolling(r.taskId);
      }
    }
    return () => {
      // Cleanup all timers on unmount
      for (const timer of pollTimers.current.values()) {
        clearInterval(timer);
      }
      pollTimers.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startPolling = useCallback((taskId: string) => {
    // Don't start duplicate polling
    if (pollTimers.current.has(taskId)) return;

    const timer = setInterval(async () => {
      try {
        const res = await fetch(`/api/status?taskId=${encodeURIComponent(taskId)}`);
        if (!res.ok) return;
        const data = await res.json();

        setResults((prev) => {
          const updated = prev.map((r) =>
            r.taskId === taskId
              ? { ...r, status: data.status, tracks: data.tracks, errorMessage: data.errorMessage }
              : r
          );
          saveResults(updated);
          return updated;
        });

        if (data.status === "complete" || data.status === "error") {
          clearInterval(timer);
          pollTimers.current.delete(taskId);
        }
      } catch {
        // Retry on next interval
      }
    }, 5000);

    pollTimers.current.set(taskId, timer);
  }, []);

  const canSubmit = country && style && mood && !loading;

  async function handleGenerate() {
    if (!canSubmit) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country, style, mood, instrumental, customPrompt }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed");
      }

      const result: GenerationResult = await res.json();
      setResults((prev) => {
        const updated = [result, ...prev];
        saveResults(updated);
        return updated;
      });

      startPolling(result.taskId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleClearHistory() {
    setResults([]);
    saveResults([]);
  }

  return (
    <div className="space-y-8">
      {/* Selectors */}
      <div className="space-y-6">
        <CountrySelector value={country} onChange={setCountry} />
        <StyleSelector value={style} onChange={setStyle} />
        <MoodSelector value={mood} onChange={setMood} />

        {/* Instrumental toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setInstrumental(!instrumental)}
            className={`w-12 h-6 rounded-full transition-colors relative ${
              instrumental ? "bg-military-light" : "bg-border"
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-foreground transition-transform ${
                instrumental ? "left-6.5" : "left-0.5"
              }`}
            />
          </button>
          <span className="text-sm text-muted">Instrumental only (no vocals)</span>
        </div>

        {/* Custom prompt */}
        <div className="space-y-2">
          <label className="block text-sm uppercase tracking-wider text-khaki font-[family-name:var(--font-heading)]">
            Custom Details (Optional)
          </label>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="Add specific details... e.g. 'include accordion', 'slow tempo', 'female vocalist'"
            rows={3}
            className="w-full bg-surface-light border border-border rounded px-4 py-3 text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-military-light focus:ring-1 focus:ring-military-light resize-none"
          />
        </div>
      </div>

      {/* Generate button */}
      <button
        onClick={handleGenerate}
        disabled={!canSubmit}
        className={`w-full py-4 rounded font-[family-name:var(--font-heading)] text-lg uppercase tracking-widest transition-all ${
          canSubmit
            ? "bg-military text-foreground hover:bg-military-light active:scale-[0.98]"
            : "bg-surface-light text-muted cursor-not-allowed"
        }`}
      >
        {loading ? (
          <span className="animate-pulse-military">Submitting...</span>
        ) : (
          "★ Generate Music ★"
        )}
      </button>

      {/* Error */}
      {error && (
        <div className="bg-danger/10 border border-danger/30 rounded p-4 text-sm text-danger">
          {error}
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-heading)] text-khaki uppercase tracking-wider">
              Generated Tracks
            </h2>
            <button
              onClick={handleClearHistory}
              className="text-xs text-muted hover:text-danger transition-colors uppercase tracking-wider"
            >
              Clear History
            </button>
          </div>
          {results.map((result) => (
            <ResultCard key={result.taskId} result={result} />
          ))}
        </div>
      )}
    </div>
  );
}
