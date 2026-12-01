import { useState } from "react";
import AdminHeader from "../components/AdminHeader";

const users = [
  { id: "U-001", name: "Amina", age: 27, city: "Douala", status: "Compte actif · Email vérifié" },
  { id: "U-002", name: "Jean-Paul", age: 29, city: "Douala", status: "Compte actif · Email vérifié" },
  { id: "U-003", name: "Nadia", age: 26, city: "Douala", status: "Compte actif · Email vérifié" },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const filtered = users.filter((user) => `${user.name} ${user.id}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="admin-page">
      <AdminHeader />
      <div className="admin-content">
        <a href="/admin" className="outline-button admin-back">← Tableau de bord</a>
        <h1>Utilisateurs</h1>
        <p className="app-subtitle">Espace réservé · Accès et décisions journalisés</p>
        <label className="admin-filter">Rechercher un utilisateur
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Nom ou identifiant" />
        </label>
        <section className="admin-user-list">
          {filtered.map((user) => (
            <article key={user.id}>
              <h2>{user.name} · {user.age} ans</h2>
              <p>{user.id} · {user.city} · {user.status}</p>
              <button type="button" className="outline-button">Examiner les signalements</button>
            </article>
          ))}
        </section>
        <p className="extract-note">Les documents d’identité ne sont pas visibles depuis la liste des membres.</p>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
