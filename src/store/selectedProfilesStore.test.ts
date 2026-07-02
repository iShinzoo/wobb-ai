import { beforeEach, describe, expect, it } from "vitest";
import type { UserProfileSummary } from "@/types";
import { useSelectedProfilesStore } from "./selectedProfilesStore";

const sampleProfile: UserProfileSummary = {
  user_id: "1",
  username: "alex",
  url: "https://example.com/alex",
  picture: "https://example.com/alex.jpg",
  fullname: "Alex Rivera",
  is_verified: true,
  followers: 125000,
};

describe("selectedProfilesStore", () => {
  beforeEach(() => {
    useSelectedProfilesStore.setState({ selectedProfiles: [] });
    localStorage.clear();
  });

  it("adds a profile once and prevents duplicates", () => {
    const { addProfile } = useSelectedProfilesStore.getState();

    addProfile(sampleProfile, "instagram");
    addProfile(sampleProfile, "instagram");

    expect(useSelectedProfilesStore.getState().selectedProfiles).toHaveLength(1);
  });

  it("removes profiles and persists them to localStorage", () => {
    const { addProfile, removeProfile } = useSelectedProfilesStore.getState();

    addProfile(sampleProfile, "instagram");
    const [firstProfile] = useSelectedProfilesStore.getState().selectedProfiles;

    removeProfile(firstProfile.username, firstProfile.platform);

    expect(useSelectedProfilesStore.getState().selectedProfiles).toHaveLength(0);
    expect(localStorage.getItem("selected-profiles")).toContain("[]");
  });
});
