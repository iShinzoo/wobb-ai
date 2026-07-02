import type { ProfileDetailResponse } from "@/types";
import instagramData from "@/assets/data/search/instagram.json";
import youtubeData from "@/assets/data/search/youtube.json";
import tiktokData from "@/assets/data/search/tiktok.json";

const profileModules = import.meta.glob<ProfileDetailResponse>(
  "../assets/data/profiles/*.json"
);

const platformData = {
  instagram: instagramData,
  youtube: youtubeData,
  tiktok: tiktokData,
};

export async function loadProfileByUsername(
  username: string
): Promise<ProfileDetailResponse | null> {
  // Try to load from dedicated profile files first
  const path = `../assets/data/profiles/${username}.json`;
  const loader = profileModules[path];

  if (loader) {
    const result = await loader();
    const data =
      (result as { default?: ProfileDetailResponse }).default ?? result;
    return data as ProfileDetailResponse;
  }

  // Fallback: search in all platform search data
  const platforms: Array<keyof typeof platformData> = [
    "instagram",
    "youtube",
    "tiktok",
  ];

  for (const plat of platforms) {
    const searchData = platformData[plat];
    const account = searchData.accounts.find((item) => {
      const profile = item.account.user_profile as any;
      const normalizedUsername = profile.username || profile.handle || profile.custom_name;
      return normalizedUsername === username;
    });

    if (account) {
      const profile = account.account.user_profile as any;
      // Normalize username for consistent access
      if (!profile.username) {
        profile.username = profile.handle || profile.custom_name || "unknown";
      }
      // Convert search data to profile detail response format
      return {
        cached: true,
        data: {
          success: true,
          user_profile: profile,
        },
      } as ProfileDetailResponse;
    }
  }

  return null;
}
