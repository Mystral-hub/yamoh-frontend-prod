// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import HomePage from "./HomePage";
import { discoveryService } from "../../discovery/services/discoveryService";
import type { SuggestedProfile } from "../../discovery/types/discovery.types";
import { profileService } from "../../profile/services/profileService";
import type { OwnProfile } from "../../profile/types/profile.types";

vi.mock("../../../components/layout/AppHeader", () => ({
  default: () => <header />,
}));

vi.mock("../../discovery/services/discoveryService", () => ({
  discoveryService: {
    discover: vi.fn(),
    receivedLikes: vi.fn(),
    setAction: vi.fn(),
    sendConnectionRequest: vi.fn(),
  },
}));

vi.mock("../../profile/services/profileService", () => ({
  profileService: {
    getMe: vi.fn(),
    updateMe: vi.fn(),
  },
}));

const currentUserProfile: OwnProfile = {
  id: "current-user",
  firstName: "Mystral",
  lastName: "Example",
  sex: "FEMALE",
  bio: null,
  age: 30,
  location: null,
  createdAt: "2026-12-10T10:00:00.000Z",
  updatedAt: "2026-12-10T10:00:00.000Z",
};

function createProfile(userId: string, firstName: string): SuggestedProfile {
  return {
    profileId: `profile-${userId}`,
    userId,
    firstName,
    age: 29,
    sex: "FEMALE",
    profession: "Architecte",
    relationshipIntent: null,
    languages: [],
    location: { country: "Cameroun", region: "Littoral", city: "Douala" },
    ethnicOrigin: null,
    interests: ["Voyages"],
    personalizedScore: 0,
    mutualScore: 0,
    photo: null,
  };
}

const mainProfile = createProfile("user-amina", "Amina");
const dailyProfile = createProfile("user-binta", "Binta");

function renderHomePage() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

describe("HomePage profile actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(profileService.getMe).mockResolvedValue(currentUserProfile);
    vi.mocked(discoveryService.discover).mockImplementation(
      async (page = 1, limit = 9) => ({
        data: page === 1 ? [mainProfile] : [dailyProfile],
        pagination: { page, limit, total: 2, hasMore: false },
      }),
    );
    vi.mocked(discoveryService.receivedLikes).mockResolvedValue({ data: [] });
    vi.mocked(discoveryService.setAction).mockResolvedValue(undefined);
    vi.mocked(discoveryService.sendConnectionRequest).mockResolvedValue(
      undefined,
    );
  });

  afterEach(cleanup);

  it("keeps a suggested profile visible after liking it", async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(await screen.findByRole("button", { name: "Aimer Amina" }));

    const likedButton = await screen.findByRole("button", {
      name: "Vous aimez Amina",
    });
    expect(likedButton).toHaveProperty("disabled", true);
    expect(screen.getByRole("heading", { name: /Amina/ })).toBeTruthy();
    expect(discoveryService.setAction).toHaveBeenCalledWith(
      "user-amina",
      "LIKED",
    );
  });

  it("keeps a suggested profile visible after sending a connection request", async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(
      await screen.findByRole("button", {
        name: "Faire connaissance avec Amina",
      }),
    );

    const sentButton = await screen.findByRole("button", {
      name: "Demande envoyée à Amina",
    });
    expect(sentButton).toHaveProperty("disabled", true);
    expect(screen.getByRole("heading", { name: /Amina/ })).toBeTruthy();
    expect(discoveryService.sendConnectionRequest).toHaveBeenCalledWith(
      "user-amina",
    );
  });

  it("keeps a daily pick visible after liking it", async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(await screen.findByRole("button", { name: "Aimer Binta" }));

    const likedButton = await screen.findByRole("button", {
      name: "Vous aimez Binta",
    });
    expect(likedButton).toHaveProperty("disabled", true);
    expect(screen.getByRole("heading", { name: /Binta/ })).toBeTruthy();
  });

  it("still removes a profile when it is skipped", async () => {
    const user = userEvent.setup();
    renderHomePage();

    await user.click(await screen.findByRole("button", { name: "Passer Amina" }));

    await waitFor(() => {
      expect(screen.queryByRole("heading", { name: /Amina/ })).toBeNull();
    });
  });

  it("includes the current user's first name in the greeting", async () => {
    renderHomePage();

    expect(
      await screen.findByRole("heading", {
        name: /Mystral, prêt·e pour une belle rencontre/,
      }),
    ).toBeTruthy();
  });
});
