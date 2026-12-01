import { useState } from "react";
import { Link } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";

const reports = [
  { id: "R-001", title: "Harcèlement", status: "À traiter" },
  { id: "R-002", title: "Faux profil", status: "En revue" },
  { id: "R-003", title: "Sollicitation", status: "À traiter" },
];

export default function AdminReportsPage() {
  const [status, setStatus] = useState("À traiter");

  return (
    <main className="admin-page">
      <AdminHeader />
      <div className="admin-content">
        <Link to="/admin" className="outline-button admin-back">← Tableau de bord</Link>
        <h1>Signalements</h1>
        <p className="app-subtitle">Espace réservé · Accès et décisions journalisés</p>
        <label className="admin-filter">Filtrer les signalements
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>À traiter</option><option>En revue</option><option>Clos</option>
          </select>
        </label>
        <section className="report-list">
          {reports.filter((report) => status === "Clos" ? false : report.status === status).map((report) => (
            <article key={report.id}>
              <div><strong>{report.id} · {report.title}</strong><p>{report.status}</p></div>
              <Link to={`/admin/reports/${report.id}`} className="outline-button">Examiner le dossier</Link>
            </article>
          ))}
          {reports.filter((report) => status === "Clos" ? false : report.status === status).length === 0 && (
            <p>Aucun signalement dans cette catégorie.</p>
          )}
        </section>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
