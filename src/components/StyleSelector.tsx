"use client";

import { MUSIC_STYLES } from "@/lib/constants";

interface StyleSelectorProps {
  value: string;
  onChange: (style: string) => void;
}

export default function StyleSelector({ value, onChange }: StyleSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm uppercase tracking-wider text-khaki font-[family-name:var(--font-heading)]">
        Music Style
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {MUSIC_STYLES.map((style) => (
          <button
            key={style.id}
            type="button"
            onClick={() => onChange(style.id)}
            className={`p-3 rounded border text-left text-sm transition-all ${
              value === style.id
                ? "border-khaki bg-military-dark text-khaki"
                : "border-border bg-surface-light text-muted hover:border-military hover:text-foreground"
            }`}
          >
            <span className="block font-bold">{style.label}</span>
            <span className="block text-xs mt-1 opacity-70">{style.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
