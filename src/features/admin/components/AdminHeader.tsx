import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function AdminHeader() {
  return (
    <header className="admin-header">
      <Link to="/admin" className="brand app-brand">
        <Heart size={21} fill="currentColor" />
        <span>YAMOH</span>
      </Link>
      <span className="admin-header-label">ESPACE ADMINISTRATION</span>
      <button type="button" className="outline-button admin-help">Aide</button>
    </header>
  );
}
