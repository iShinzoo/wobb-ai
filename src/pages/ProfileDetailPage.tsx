import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import type { FullUserProfile, ProfileDetailResponse } from "@/types";
import { useSelectedProfilesStore } from "@/store/selectedProfilesStore";
import { formatEngagementRate } from "@/utils/formatters";
import { loadProfileByUsername } from "@/utils/profileLoader";

function formatFollowersDetail(count: number) {
  if (count >= 1000000) return `${(count / 1000000).toFixed(2)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return String(count);
}

export function ProfileDetailPage() {
  const { username } = useParams<{ username: string }>();
  const [searchParams] = useSearchParams();
  const platform = searchParams.get("platform") || "unknown";
  const [profileData, setProfileData] = useState<ProfileDetailResponse | null>(null);
  const [loaded, setLoaded] = useState(false);
  const addProfile = useSelectedProfilesStore((state) => state.addProfile);
  const selectedProfiles = useSelectedProfilesStore((state) => state.selectedProfiles);

  useEffect(() => {
    if (!username) return;

    loadProfileByUsername(username).then((data) => {
      setProfileData(data);
      setLoaded(true);
    });
  }, [username]);

  const isSelected = useMemo(() => {
    if (!profileData?.data.user_profile) return false;
    return selectedProfiles.some(
      (item) => item.username === profileData.data.user_profile.username && item.platform === platform
    );
  }, [platform, profileData, selectedProfiles]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (profileData?.data.user_profile) {
      img.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${profileData.data.user_profile.username}`;
    }
  };

  if (!username) {
    return (
      <Layout>
        <p>Invalid profile</p>
        <Link to="/">Back</Link>
      </Layout>
    );
  }

  if (!loaded) {
    return (
      <Layout title={`@${username}`} subtitle="Loading profile insights…">
        <p className="text-slate-400">Loading...</p>
      </Layout>
    );
  }

  if (!profileData) {
    return (
      <Layout title={`@${username}`} subtitle="We could not find that profile in the local dataset.">
        <p className="mb-4 text-red-600">
          Could not load profile details for {username}
        </p>
        <Link to="/" className="text-sm font-medium text-violet-600 underline">
          Back to search
        </Link>
      </Layout>
    );
  }

  const user: FullUserProfile = profileData.data.user_profile;

  return (
    <Layout title={user.fullname} subtitle={`A detailed view for ${user.username} on ${platform}`}>
      <Link to={`/?platform=${platform}`} className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:gap-2 transition-all duration-200 group">
        <span className="text-lg group-hover:-translate-x-0.5 transition-transform duration-200">←</span> Back
      </Link>

      <div className="mx-auto max-w-4xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition-shadow duration-300 animate-fade-in-up">
        <div className="flex flex-col gap-8 md:flex-row md:items-start">
          <div className="flex-shrink-0">
            <img
              src={user.picture}
              alt={user.fullname}
              onError={handleImageError}
              className="h-28 w-28 rounded-lg border border-slate-300 object-cover shadow-sm"
            />
          </div>
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">@{user.username}</h1>
              {user.is_verified && (
                <div className="inline-flex items-center gap-1 rounded-full border border-blue-400 bg-blue-50 px-2 py-1">
                  <svg className="w-3.5 h-3.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M6.267 3.455a3.066 3.066 0 001.745-.723p.5a3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                  </svg>
                  <span className="text-sm font-semibold text-blue-600">Verified</span>
                </div>
              )}
            </div>
            <p className="text-lg text-slate-700 font-semibold">{user.fullname}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="inline-block rounded-lg border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 uppercase tracking-wider">
                🎯 {platform}
              </span>
            </div>

            {user.description && (
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 font-medium">{user.description}</p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => addProfile(user, platform as "instagram" | "youtube" | "tiktok")}
                className={`rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-1 active:translate-y-0 border ${
                  isSelected
                    ? "bg-red-500 border-red-400 text-white hover:bg-red-600"
                    : "bg-slate-100 border-slate-300 text-slate-900 hover:bg-slate-200"
                }`}
              >
                {isSelected ? "✕ Remove" : "✚ Add to Shortlist"}
              </button>
              {user.url && (
                <a
                  href={user.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 shadow-sm hover:shadow-md hover:bg-slate-50 hover:-translate-y-1 active:translate-y-0"
                >
                  View Profile →
                </a>
              )}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <p className="text-sm font-semibold text-slate-700">👥 Followers</p>
                <div className="mt-2 text-2xl font-bold text-slate-900">{formatFollowersDetail(user.followers)}</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <p className="text-sm font-semibold text-slate-700">⚡ Engagement</p>
                <div className="mt-2 text-2xl font-bold text-slate-900">
                  {user.engagement_rate !== undefined ? (user.engagement_rate * 10000).toFixed(2) + "%" : "N/A"}
                </div>
              </div>
              {user.posts_count !== undefined && (
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <p className="text-sm font-semibold text-slate-700">📝 Posts</p>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{user.posts_count}</div>
                </div>
              )}
              {user.avg_likes !== undefined && (
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <p className="text-sm font-semibold text-slate-700">❤️ Avg Likes</p>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{formatFollowersDetail(user.avg_likes)}</div>
                </div>
              )}
              {user.avg_comments !== undefined && (
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <p className="text-sm font-semibold text-slate-700">💬 Avg Comments</p>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{user.avg_comments}</div>
                </div>
              )}
              {user.avg_views !== undefined && user.avg_views > 0 && (
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <p className="text-sm font-semibold text-slate-700">👁️ Avg Views</p>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{formatFollowersDetail(user.avg_views)}</div>
                </div>
              )}
              {user.engagements !== undefined && (
                <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                  <p className="text-sm font-semibold text-slate-700">📊 Engagements</p>
                  <div className="mt-2 text-2xl font-bold text-slate-900">{formatEngagementRate(user.engagement_rate)}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
