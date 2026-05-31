import type { PersonInput } from "@/lib/types";

export type ResolvedProfile = {
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  firstSeenDate?: string;
};

export type ProfileResolver = {
  resolveProfile(handle: string, platform?: string, manual?: PersonInput): Promise<ResolvedProfile>;
};

export const manualProfileResolver: ProfileResolver = {
  async resolveProfile(handle, _platform, manual) {
    return {
      displayName: manual?.displayName || manual?.nameOrHandle || handle,
      avatarUrl: manual?.avatarUrl,
      bio: manual?.bio
    };
  }
};

export const mockProfileResolver: ProfileResolver = {
  async resolveProfile(handle) {
    const clean = handle.replace(/^@/, "");
    return {
      displayName: clean || "Mystery Match",
      bio: "Mock profile signal used for local demo mode.",
      firstSeenDate: "2024-01-01"
    };
  }
};

// Future adapters can wrap Apify, SociaVault, BrightData, or official APIs here.
// The MVP intentionally avoids unauthorized scraping and stores only user-submitted fields.
