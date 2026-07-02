import { describe, expect, it } from "vitest";
import { filterProfiles } from "./dataHelpers";

describe("filterProfiles", () => {
  it("handles profiles with missing username or fullname without crashing", () => {
    const profiles = [
      {
        user_id: "1",
        username: undefined as unknown as string,
        url: "https://example.com/1",
        picture: "https://example.com/1.jpg",
        fullname: "Example User",
        is_verified: false,
        followers: 1000,
      },
      {
        user_id: "2",
        username: "creator",
        url: "https://example.com/2",
        picture: "https://example.com/2.jpg",
        fullname: undefined as unknown as string,
        is_verified: false,
        followers: 2000,
      },
    ];

    expect(() => filterProfiles(profiles, "creator")).not.toThrow();
    expect(filterProfiles(profiles, "creator")).toHaveLength(1);
  });
});
