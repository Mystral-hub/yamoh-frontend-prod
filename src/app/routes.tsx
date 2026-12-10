import {
  createBrowserRouter,
} from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import NotFoundPage from "../pages/NotFoundPage";
import HomePage from "../features/home/pages/HomePage";

import LoginPage from "../features/auth/pages/LoginPage";
import SignupPage from "../features/auth/pages/SignupPage";
import IdentityPage from "../features/onboarding/pages/IdentityPage";
import PreferencesPage from "../features/onboarding/pages/PreferencesPage";
import PresentationPage from "../features/onboarding/pages/PresentationPage";
import DiscoveryPage from "../features/discovery/pages/DiscoveryPage";
import ProfilePage from "../features/profile/pages/ProfilePage";
import ConnectionsPage from "../features/connections/pages/ConnectionsPage";
import MessagesPage from "../features/connections/pages/MessagesPage";
import NotificationsPage from "../features/connections/pages/NotificationsPage";
import SettingsPage from "../features/settings/pages/SettingsPage";
import SecurityPage from "../features/settings/pages/SecurityPage";
import AdminDashboardPage from "../features/admin/pages/AdminDashboardPage";
import AdminReportsPage from "../features/admin/pages/AdminReportsPage";
import AdminReportDetailPage from "../features/admin/pages/AdminReportDetailPage";
import AdminUsersPage from "../features/admin/pages/AdminUsersPage";
import AdminVerificationsPage from "../features/admin/pages/AdminVerificationsPage";
import { RequireAuth, RequireRole } from "./guards/RouteGuards";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: "/home",
        element: <HomePage />,
      },
      {
        path: "/onboarding/identity",
        element: <IdentityPage />,
      },
      {
        path: "/onboarding/preferences",
        element: <PreferencesPage />,
      },
      {
        path: "/onboarding/presentation",
        element: <PresentationPage />,
      },
      {
        path: "/discovery",
        element: <DiscoveryPage />,
      },
      {
        path: "/profile",
        element: <ProfilePage />,
      },
      {
        path: "/profile/:id",
        element: <ProfilePage />,
      },
      {
        path: "/connections",
        element: <ConnectionsPage />,
      },
      {
        path: "/messages",
        element: <MessagesPage />,
      },
      {
        path: "/notifications",
        element: <NotificationsPage />,
      },
      {
        path: "/settings",
        element: <SettingsPage />,
      },
      {
        path: "/security",
        element: <SecurityPage />,
      },
      {
        element: <RequireRole role="admin" />,
        children: [
          {
            path: "/admin",
            element: <AdminDashboardPage />,
          },
          {
            path: "/admin/reports",
            element: <AdminReportsPage />,
          },
          {
            path: "/admin/reports/:id",
            element: <AdminReportDetailPage />,
          },
          {
            path: "/admin/users",
            element: <AdminUsersPage />,
          },
          {
            path: "/admin/verifications",
            element: <AdminVerificationsPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);