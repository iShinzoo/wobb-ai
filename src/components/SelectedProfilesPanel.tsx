import { Link } from "react-router-dom";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";
import { Trash2, BookmarkPlus } from "lucide-react";

const platformEmojis: Record<string, string> = {
  instagram: "📸",
  youtube: "📺",
  tiktok: "♪",
};

export function SelectedProfilesPanel() {
  const selectedProfiles = useSelectedProfilesStore((state) => state.selectedProfiles);
  const removeProfile = useSelectedProfilesStore((state) => state.removeProfile);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm h-fit sticky top-6 animate-fade-in-up hover:shadow-md transition-shadow duration-300">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookmarkPlus className="w-5 h-5 text-slate-700" />
          <div>
            <p className="text-sm font-semibold text-slate-900">Your Shortlist</p>
            <p className="text-xs text-slate-600 font-medium">
              {selectedProfiles.length} creator{selectedProfiles.length === 1 ? "" : "s"}
            </p>
          </div>
        </div>
      </div>

      {selectedProfiles.length === 0 ? (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-center">
          <p className="font-semibold text-slate-700">✨ Start Building</p>
          <p className="text-xs text-slate-600 mt-1 font-medium">Add creators to your shortlist</p>
        </div>
      ) : (
        <ul className="space-y-2 max-h-96 overflow-y-auto">
          {selectedProfiles.map((profile) => (
            <li
              key={profile.id}
              className="group flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 hover:bg-slate-100 hover:-translate-y-0.5 transition-all duration-200 hover:shadow-sm"
            >
              <Link
                to={`/profile/${profile.username}?platform=${profile.platform}`}
                className="min-w-0 flex-1 hover:opacity-70 transition-opacity duration-200"
              >
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="text-base">{platformEmojis[profile.platform]}</span>
                  <p className="truncate text-xs font-semibold text-slate-900">@{profile.username}</p>
                </div>
                <p className="truncate text-xs text-slate-600 font-medium">{profile.fullname}</p>
              </Link>
              <button
                type="button"
                onClick={() => removeProfile(profile.username, profile.platform)}
                className="flex-shrink-0 rounded-lg p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200 border border-transparent hover:border-red-300"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
