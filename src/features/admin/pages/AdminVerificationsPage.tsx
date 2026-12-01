import { useState } from "react";
import AdminHeader from "../components/AdminHeader";

const verifications = [
  { id: "Claire", description: "Contact vérifié · Identité à examiner" },
  { id: "Alain", description: "Contact vérifié · Identité à examiner" },
  { id: "Sarah", description: "Contact vérifié · Identité à examiner" },
];

export default function AdminVerificationsPage() {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <main className="admin-page">
      <AdminHeader />
      <div className="admin-content">
        <a href="/admin" className="outline-button admin-back">← Tableau de bord</a>
        <h1>Vérifications d’identité</h1>
        <p className="app-subtitle">Espace réservé · Accès et décisions journalisés</p>
        <strong className="admin-count">8 demandes en attente</strong>
        <section className="verification-list">
          {verifications.map((item) => (
            <article key={item.id}>
              <h2>{item.id} · Demande de vérification</h2>
              <p>{item.description}</p>
              <label>Motif de décision
                <input
                  value={notes[item.id] ?? ""}
                  onChange={(event) => setNotes((current) => ({ ...current, [item.id]: event.target.value }))}
                  placeholder="Document visible et informations concordantes"
                />
              </label>
              <div><button type="button" className="primary-button">Valider</button><button type="button" className="outline-button">Demander un nouveau document</button></div>
            </article>
          ))}
        </section>
        <p className="extract-note">Aucun document sensible réel n’est inclus dans cette maquette.</p>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
