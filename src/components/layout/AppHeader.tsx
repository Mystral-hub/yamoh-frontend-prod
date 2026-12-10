import { Bell, Compass, Heart, House, MessageCircle, Settings, User, Users } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import "./AppHeader.css";

const mainLinks = [
  { to: "/home", label: "Accueil" },
  { to: "/discovery", label: "Découvrir" },
  { to: "/connections", label: "Connexions" },
  { to: "/messages", label: "Messages" },
  { to: "/profile", label: "Mon profil" },
];

const mobileLinks = [
  { to: "/home", label: "Accueil", Icon: House },
  { to: "/discovery", label: "Découvrir", Icon: Compass },
  { to: "/connections", label: "Connexions", Icon: Users },
  { to: "/messages", label: "Messages", Icon: MessageCircle },
  { to: "/profile", label: "Profil", Icon: User },
];

export default function AppHeader() {
  return (
    <header className="member-header">
      <div className="member-header-inner">
        <Link to="/home" className="member-brand" aria-label="YAMOH — accueil">
          <span className="member-brand-mark">
            <Heart size={22} fill="currentColor" aria-hidden="true" />
          </span>
          <span>YAMOH</span>
        </Link>

        <nav className="member-primary-nav" aria-label="Navigation principale">
          {mainLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `member-nav-link${isActive ? " is-active" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <nav className="member-secondary-nav" aria-label="Navigation secondaire">
          <Link
            to="/notifications"
            className="member-icon-link"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={18} aria-hidden="true" />
          </Link>
          <Link
            to="/settings"
            className="member-icon-link"
            aria-label="Paramètres"
            title="Paramètres"
          >
            <Settings size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>

      <nav className="member-mobile-nav" aria-label="Navigation mobile">
        {mobileLinks.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `member-mobile-link${isActive ? " is-active" : ""}`
            }
          >
            <Icon size={20} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
