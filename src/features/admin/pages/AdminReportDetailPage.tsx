import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";

export default function AdminReportDetailPage() {
  const { id = "R-001" } = useParams();
  const [action, setAction] = useState("Suspendre le compte");
  const title = id === "R-002" ? "Faux profil" : id === "R-003" ? "Sollicitation" : "Harcèlement";

  return (
    <main className="admin-page">
      <AdminHeader />
      <div className="admin-content admin-detail">
        <Link to="/admin/reports" className="outline-button admin-back">← Tableau de bord</Link>
        <h1>Détail du signalement {id}</h1>
        <p className="app-subtitle">Espace réservé · Accès et décisions journalisés</p>
        <div className="admin-detail-grid">
          <section className="admin-details">
            <label>Type<input readOnly value={title} /></label>
            <label>Utilisateur<input readOnly value={id === "R-002" ? "U-102" : id === "R-003" ? "U-103" : "U-101"} /></label>
            <label>Statut · À traiter</label>
            <h2>Extrait · 10 derniers messages</h2>
            <p className="extract-note">Aperçu anonymisé · Données de démonstration</p>
            {Array.from({ length: 10 }).map((_, index) => (
              <p className="extract-line" key={index}>{String(index + 1).padStart(2, "0")} · Membre : Je préfère arrêter cette conversation.</p>
            ))}
          </section>

          <section className="admin-decision">
            <h2>Analyse et décision</h2>
            <label>Notes internes<textarea defaultValue="Contacts répétés après un refus explicite." /></label>
            <label>Action de modération
              <select value={action} onChange={(event) => setAction(event.target.value)}>
                <option>Suspendre le compte</option>
                <option>Clôturer sans sanction</option>
                <option>Demander des informations</option>
              </select>
            </label>
            <p>Motivez la décision et vérifiez le contexte avant de confirmer. La clôture et la suspension sont des actions distinctes.</p>
            <button type="button" className="outline-button">Clôturer sans sanction</button>
            <button type="button" className="primary-button">Suspendre le compte</button>
          </section>
        </div>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
