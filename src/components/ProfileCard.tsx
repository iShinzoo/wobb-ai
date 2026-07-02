import { useNavigate } from "react-router-dom";
import type { Platform, UserProfileSummary } from "@/types";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";
import { Plus, X } from "lucide-react";

interface ProfileCardProps {
  profile: UserProfileSummary;
  platform: Platform;
  searchQuery: string;
  onProfileClick?: (username: string) => void;
}

function formatFollowersLocal(count: number) {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M followers`;
  if (count >= 1000) return `${(count / 1000).toFixed(0)}K followers`;
  return `${count} followers`;
}

const platformBorders: Record<Platform, { border: string; icon: string }> = {
  instagram: { border: "border-pink-300", icon: "📸" },
  youtube: { border: "border-red-300", icon: "📹" },
  tiktok: { border: "border-cyan-300", icon: "♪" },
};

export function ProfileCard({
  profile,
  platform,
  searchQuery,
  onProfileClick,
}: ProfileCardProps) {
  const navigate = useNavigate();
  const { addProfile, removeProfile } = useSelectedProfilesStore();
  const selectedProfiles = useSelectedProfilesStore((state) => state.selectedProfiles);

  const isSelected = selectedProfiles.some(
    (item) => item.username === profile.username && item.platform === platform
  );

  const handleClick = () => {
    onProfileClick?.(profile.username);
    navigate(`/profile/${profile.username}?platform=${platform}`);
  };

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    if (isSelected) {
      removeProfile(profile.username, platform);
    } else {
      addProfile(profile, platform);
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    img.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.username}`;
  };

  const colors = platformBorders[platform];

  return (
    <article
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }}
      role="button"
      tabIndex={0}
      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-slate-300 cursor-pointer animate-fade-in-up"
      data-search={searchQuery}
    >
      <div className="relative flex items-center gap-3">
        <div className="relative">
          <img
            src={profile.picture}
            alt={profile.fullname}
            onError={handleImageError}
            className="h-14 w-14 rounded-lg object-cover shadow-md group-hover:shadow-lg transition-shadow duration-300"
          />
          {profile.is_verified && (
            <div className="absolute -bottom-1 -right-1 bg-blue-500 rounded-full p-1 shadow-sm border border-blue-400">
              <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.267 3.455a3.066 3.066 0 001.745-.723p.5a3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
              </svg>
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 mb-0.5">
            <span className="font-semibold text-slate-900 truncate text-sm">@{profile.username}</span>
            <span className="text-base">{colors.icon}</span>
          </div>
          <p className="text-xs text-slate-600 truncate font-medium">{profile.fullname}</p>
          <p className="text-xs text-slate-500 mt-0.5">{formatFollowersLocal(profile.followers)}</p>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          className={`ml-2 flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg font-semibold transition-all duration-200 border shadow-sm hover:shadow-md hover:-translate-y-1 active:translate-y-0 ${
            isSelected
              ? `bg-red-500 border-red-400 text-white hover:bg-red-600`
              : `bg-slate-100 border-slate-300 text-slate-900 hover:bg-slate-200`
          }`}
          title={isSelected ? "Remove from shortlist" : "Add to shortlist"}
        >
          {isSelected ? <X size={18} /> : <Plus size={18} />}
        </button>
      </div>
    </article>
  );
}
