import type { Platform } from "@/types";
import { PLATFORMS, getPlatformLabel } from "@/utils/dataHelpers";
import { Search } from "lucide-react";

interface PlatformFilterProps {
  selected: Platform;
  onChange: (platform: Platform) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function PlatformFilter({
  selected,
  onChange,
  searchQuery,
  onSearchChange,
}: PlatformFilterProps) {
  const platformBorders: Record<Platform, { border: string; bg: string }> = {
    instagram: { border: "border-pink-300", bg: "bg-pink-500" },
    youtube: { border: "border-red-300", bg: "bg-red-500" },
    tiktok: { border: "border-cyan-300", bg: "bg-cyan-400" },
  };

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 animate-fade-in-up">
      <div className="flex flex-wrap gap-2">
        {PLATFORMS.map((p) => {
          const isSelected = selected === p;
          const colors = platformBorders[p];
          return (
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)}
              className={`relative px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                isSelected
                  ? `${colors.bg} text-white shadow-md hover:shadow-lg hover:-translate-y-1`
                  : `border-2 ${colors.border} text-slate-700 bg-white hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0`
              }`}
            >
              {getPlatformLabel(p)}
            </button>
          );
        })}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search creators by username or name..."
          className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white focus:ring-1 focus:ring-slate-200 transition-all duration-200"
        />
      </div>
    </div>
  );
}
