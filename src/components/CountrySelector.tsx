"use client";

import { COUNTRY_GROUPS } from "@/lib/constants";

interface CountrySelectorProps {
  value: string;
  onChange: (country: string) => void;
}

export default function CountrySelector({ value, onChange }: CountrySelectorProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm uppercase tracking-wider text-khaki font-[family-name:var(--font-heading)]">
        Select Country
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-surface-light border border-border rounded px-4 py-3 text-foreground focus:outline-none focus:border-military-light focus:ring-1 focus:ring-military-light appearance-none cursor-pointer"
      >
        <option value="">— Choose a Nation —</option>
        {COUNTRY_GROUPS.map((group) => (
          <optgroup key={group.label} label={`━━ ${group.label} ━━`}>
            {group.countries.map((country) => (
              <option key={country.code} value={country.name}>
                {country.flag} {country.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}
