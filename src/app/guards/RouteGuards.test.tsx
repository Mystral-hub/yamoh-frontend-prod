// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { authStorageKeys } from "../../services/storage";
import { RequireAuth, RequireRole } from "./RouteGuards";

function renderProtectedRoutes(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/login" element={<p>login page</p>} />
        <Route element={<RequireAuth />}>
          <Route path="/discovery" element={<p>discovery page</p>} />
          <Route element={<RequireRole role="admin" />}>
            <Route path="/admin" element={<p>admin page</p>} />
          </Route>
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

function saveSession(role: "user" | "admin") {
  localStorage.setItem(authStorageKeys.accessToken, "access-token");
  localStorage.setItem(authStorageKeys.refreshToken, "refresh-token");
  localStorage.setItem(
    authStorageKeys.user,
    JSON.stringify({ id: "member-1", email: "member@example.com", role }),
  );
}

describe("route guards", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("redirects unauthenticated visitors from protected pages to login", async () => {
    renderProtectedRoutes("/discovery");

    expect(await screen.findByText("login page")).toBeTruthy();
  });

  it("rejects malformed stored user data", async () => {
    localStorage.setItem(authStorageKeys.accessToken, "access-token");
    localStorage.setItem(authStorageKeys.refreshToken, "refresh-token");
    localStorage.setItem(authStorageKeys.user, "{");
    renderProtectedRoutes("/discovery");

    expect(await screen.findByText("login page")).toBeTruthy();
  });

  it("allows authenticated users to access member pages", () => {
    saveSession("user");
    renderProtectedRoutes("/discovery");

    expect(screen.getByText("discovery page")).toBeTruthy();
  });

  it("redirects non-admin users away from admin pages", async () => {
    saveSession("user");
    renderProtectedRoutes("/admin");

    expect(await screen.findByText("discovery page")).toBeTruthy();
  });

  it("allows admins to access admin pages", () => {
    saveSession("admin");
    renderProtectedRoutes("/admin");

    expect(screen.getByText("admin page")).toBeTruthy();
  });

  it("redirects when the session expires while a protected page is open", async () => {
    saveSession("user");
    renderProtectedRoutes("/discovery");
    localStorage.clear();
    window.dispatchEvent(new Event("auth:session-expired"));

    await waitFor(() => expect(screen.getByText("login page")).toBeTruthy());
  });
});
