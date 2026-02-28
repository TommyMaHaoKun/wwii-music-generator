"use client";

import { MOODS } from "@/lib/constants";

interface MoodSelectorProps {
  value: string;
  onChange: (mood: string) => void;
}

export default function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm uppercase tracking-wider text-khaki font-[family-name:var(--font-heading)]">
        Mood
      </label>
      <div className="flex flex-wrap gap-2">
        {MOODS.map((mood) => (
          <button
            key={mood.id}
            type="button"
            onClick={() => onChange(mood.id)}
            className={`px-4 py-2 rounded-full border text-sm transition-all ${
              value === mood.id
                ? "border-khaki bg-military-dark text-khaki"
                : "border-border bg-surface-light text-muted hover:border-military hover:text-foreground"
            }`}
          >
            {mood.icon} {mood.label}
          </button>
        ))}
      </div>
    </div>
  );
}
