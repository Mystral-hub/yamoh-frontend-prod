import { Link } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";

export default function AdminDashboardPage() {
  return (
    <main className="admin-page">
      <AdminHeader />
      <div className="admin-content">
        <p className="admin-breadcrumb">YAMOH / ADMIN</p>
        <h1>Vue d’ensemble</h1>
        <p className="app-subtitle">Accès réservé aux personnes autorisées · Données de démonstration</p>

        <nav className="admin-tabs" aria-label="Administration">
          <Link to="/admin" className="active">Dashboard</Link>
          <Link to="/admin/users">Utilisateurs</Link>
          <Link to="/admin/reports">Signalements</Link>
          <Link to="/admin/verifications">Vérifications</Link>
        </nav>

        <section className="admin-stats">
          <article><span>Utilisateurs</span><strong>2 840</strong><p>Membres inscrits</p></article>
          <article><span>Signalements</span><strong>12 à traiter</strong><p>File de modération</p></article>
          <article><span>Vérifications</span><strong>8 en attente</strong><p>Identité à examiner</p></article>
        </section>

        <section className="admin-panel">
          <h2>Signalements récents</h2>
          <article><div><strong>R-001 · Harcèlement</strong><p>À traiter · Priorité normale</p></div><Link to="/admin/reports/R-001" className="outline-button">Examiner</Link></article>
          <article><div><strong>R-002 · Faux profil</strong><p>En revue · Priorité normale</p></div><Link to="/admin/reports/R-002" className="outline-button">Examiner</Link></article>
          <article><div><strong>R-003 · Sollicitation</strong><p>À traiter · Priorité normale</p></div><Link to="/admin/reports/R-003" className="outline-button">Examiner</Link></article>
          <Link to="/admin/reports" className="outline-button">Voir tous les signalements</Link>
        </section>

        <aside className="admin-note">
          <strong>Chaque décision doit être motivée.</strong>
          <p>Les documents d’identité et les extraits de conversation sont réservés aux rôles habilités. Les actes et décisions sont journalisés.</p>
        </aside>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
