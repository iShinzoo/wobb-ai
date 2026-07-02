import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Platform, UserProfileSummary } from "@/types";

export interface SelectedProfile extends UserProfileSummary {
  id: string;
  platform: Platform;
}

interface SelectedProfilesState {
  selectedProfiles: SelectedProfile[];
  addProfile: (profile: UserProfileSummary, platform: Platform) => void;
  removeProfile: (username: string, platform: Platform) => void;
  clearProfiles: () => void;
}

const createProfileId = (profile: UserProfileSummary, platform: Platform) =>
  `${platform}:${profile.username}`;

export const useSelectedProfilesStore = create<SelectedProfilesState>()(
  persist(
    (set, get) => ({
      selectedProfiles: [],
      addProfile: (profile, platform) => {
        const id = createProfileId(profile, platform);
        const exists = get().selectedProfiles.some((item) => item.id === id);
        if (exists) return;

        set((state) => ({
          selectedProfiles: [
            ...state.selectedProfiles,
            { ...profile, id, platform },
          ],
        }));
      },
      removeProfile: (username, platform) => {
        const id = createProfileId({ username } as UserProfileSummary, platform);
        set((state) => ({
          selectedProfiles: state.selectedProfiles.filter((item) => item.id !== id),
        }));
      },
      clearProfiles: () => set({ selectedProfiles: [] }),
    }),
    {
      name: "selected-profiles",
      partialize: (state) => ({ selectedProfiles: state.selectedProfiles }),
    }
  )
);
