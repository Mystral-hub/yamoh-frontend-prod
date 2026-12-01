import { useState } from "react";
import AdminHeader from "../components/AdminHeader";
import {
  adminContentClassName,
  adminPageClassName,
  appFooterClassName,
  appInputClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

const verifications = [
  { id: "Claire", description: "Contact vérifié · Identité à examiner" },
  { id: "Alain", description: "Contact vérifié · Identité à examiner" },
  { id: "Sarah", description: "Contact vérifié · Identité à examiner" },
];

export default function AdminVerificationsPage() {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <main className={adminPageClassName}>
      <AdminHeader />
      <div className={adminContentClassName}>
        <a href="/admin" className={`${outlineButtonClassName} mb-[18px] text-[0.72rem]`}>← Tableau de bord</a>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Vérifications d’identité</h1>
        <p className="mb-[22px] text-[0.82rem] text-[#746b71]">Espace réservé · Accès et décisions journalisés</p>
        <strong className="my-4 block text-[0.78rem] text-yamoh-primary">8 demandes en attente</strong>
        <section className="max-w-[1100px] rounded-xl border border-[#eee3e7] bg-white p-4">
          {verifications.map((item) => (
            <article className="min-h-[190px] border-b border-[#f1e9ec] py-3 last:border-b-0" key={item.id}>
              <h2 className="mb-1 text-[0.82rem] text-yamoh-primary">{item.id} · Demande de vérification</h2>
              <p className="text-[0.64rem] text-[#746b71]">{item.description}</p>
              <label className="mb-3 mt-3 block text-[0.68rem] font-bold text-[#342c31]">Motif de décision
                <input
                  className={`${appInputClassName} mt-[7px] h-12 px-3`}
                  value={notes[item.id] ?? ""}
                  onChange={(event) => setNotes((current) => ({ ...current, [item.id]: event.target.value }))}
                  placeholder="Document visible et informations concordantes"
                />
              </label>
              <div className="mt-2 flex gap-2 max-[601px]:flex-col max-[601px]:items-start"><button type="button" className={`${primaryButtonClassName} mt-2 text-[0.68rem]`}>Valider</button><button type="button" className={`${outlineButtonClassName} mt-2 text-[0.68rem]`}>Demander un nouveau document</button></div>
            </article>
          ))}
        </section>
        <p className="text-[0.64rem] text-[#746b71]">Aucun document sensible réel n’est inclus dans cette maquette.</p>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
