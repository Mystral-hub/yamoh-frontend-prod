import { useState } from "react";
import AdminHeader from "../components/AdminHeader";
import {
  adminContentClassName,
  adminPageClassName,
  appFooterClassName,
  appInputClassName,
  outlineButtonClassName,
} from "../../../components/ui/tailwind";

const users = [
  { id: "U-001", name: "Amina", age: 27, city: "Douala", status: "Compte actif · Email vérifié" },
  { id: "U-002", name: "Jean-Paul", age: 29, city: "Douala", status: "Compte actif · Email vérifié" },
  { id: "U-003", name: "Nadia", age: 26, city: "Douala", status: "Compte actif · Email vérifié" },
];

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const filtered = users.filter((user) => `${user.name} ${user.id}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className={adminPageClassName}>
      <AdminHeader />
      <div className={adminContentClassName}>
        <a href="/admin" className={`${outlineButtonClassName} mb-[18px] text-[0.72rem]`}>← Tableau de bord</a>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Utilisateurs</h1>
        <p className="mb-[22px] text-[0.82rem] text-[#746b71]">Espace réservé · Accès et décisions journalisés</p>
        <label className="my-[18px] block max-w-[1100px] text-[0.68rem] font-bold text-[#342c31]">Rechercher un utilisateur
          <input className={`${appInputClassName} mt-[7px] h-12 px-3`} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Nom ou identifiant" />
        </label>
        <section className="max-w-[1100px] rounded-xl border border-[#eee3e7] bg-white p-4">
          {filtered.map((user) => (
            <article className="min-h-28 border-b border-[#f1e9ec] py-3 last:border-b-0" key={user.id}>
              <h2 className="mb-1 text-[0.82rem] text-yamoh-primary">{user.name} · {user.age} ans</h2>
              <p className="text-[0.64rem] text-[#746b71]">{user.id} · {user.city} · {user.status}</p>
              <button type="button" className={`${outlineButtonClassName} mt-2 text-[0.68rem]`}>Examiner les signalements</button>
            </article>
          ))}
        </section>
        <p className="text-[0.64rem] text-[#746b71]">Les documents d’identité ne sont pas visibles depuis la liste des membres.</p>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
