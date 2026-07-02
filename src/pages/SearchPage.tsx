import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { Platform } from "@/types";
import { Layout } from "@/components/Layout";
import { PlatformFilter } from "@/components/PlatformFilter";
import { ProfileList } from "@/components/ProfileList";
import { SelectedProfilesPanel } from "@/components/SelectedProfilesPanel";
import { extractProfiles, filterProfiles } from "@/utils/dataHelpers";

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const initialPlatform = (searchParams.get("platform") as Platform) || "instagram";
  const [platform, setPlatform] = useState<Platform>(initialPlatform);
  const [searchQuery, setSearchQuery] = useState("");

  const allProfiles = useMemo(() => extractProfiles(platform), [platform]);
  const filtered = useMemo(() => filterProfiles(allProfiles, searchQuery), [allProfiles, searchQuery]);

  return (
    <Layout
      title="Find your next creator"
      subtitle="Browse verified profiles across Instagram, YouTube and TikTok with a polished shortlist experience."
    >
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <PlatformFilter
            selected={platform}
            onChange={(p) => {
              setPlatform(p);
              setSearchQuery("");
            }}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />

          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-slate-900">Trending Creators</p>
                <p className="text-sm text-slate-600 font-medium">
                  {filtered.length === 0 
                    ? `No results for "${searchQuery}"` 
                    : `${filtered.length} creator${filtered.length === 1 ? "" : "s"}`}
                </p>
              </div>
              <div className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 uppercase tracking-widest">
                {platform === "instagram" ? "📸 Visual" : platform === "youtube" ? "📹 Long-form" : "♪ Short-form"}
              </div>
            </div>

            <ProfileList
              profiles={filtered}
              platform={platform}
              searchQuery={searchQuery}
              onProfileClick={() => undefined}
            />
          </section>
        </div>

        <SelectedProfilesPanel />
      </div>
    </Layout>
  );
}
