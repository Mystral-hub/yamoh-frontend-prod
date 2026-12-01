import { Link, NavLink } from "react-router-dom";
import { Heart, Settings, Bell, Compass, Users, MessageCircle, User } from "lucide-react";

export default function AppHeader() {
  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `app-nav-item${isActive ? " active" : ""}`;

  return (
    <header className="app-header">
      <Link to="/discovery" className="brand app-brand">
        <Heart size={21} fill="currentColor" />
        <span>YAMOH</span>
      </Link>

      <nav className="app-main-nav" aria-label="Navigation principale">
        <NavLink to="/discovery" className={itemClass}>Découvrir</NavLink>
        <NavLink to="/connections" className={itemClass}>Connexions</NavLink>
        <NavLink to="/messages" className={itemClass}>Messages</NavLink>
        <NavLink to="/profile" className={itemClass}>Mon profil</NavLink>
      </nav>

      <nav className="app-secondary-nav" aria-label="Navigation secondaire">
        <Link to="/settings" className="app-nav-item settings-link"><Settings size={15} /> Paramètres</Link>
        <Link to="/notifications" className="app-nav-item notifications-link"><Bell size={15} /> Notifications</Link>
      </nav>
      <nav className="app-mobile-nav" aria-label="Navigation mobile">
        <NavLink to="/discovery" className={itemClass}><Compass size={20} /><span>Découvrir</span></NavLink>
        <NavLink to="/connections" className={itemClass}><Users size={20} /><span>Connexions</span></NavLink>
        <NavLink to="/messages" className={itemClass}><MessageCircle size={20} /><span>Messages</span></NavLink>
        <NavLink to="/notifications" className={itemClass}><Bell size={20} /><span>Alertes</span></NavLink>
        <NavLink to="/profile" className={itemClass}><User size={20} /><span>Profil</span></NavLink>
      </nav>
    </header>
  );
}
