import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";
import {
  adminContentClassName,
  adminPageClassName,
  appFooterClassName,
  appInputClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

export default function AdminReportDetailPage() {
  const { id = "R-001" } = useParams();
  const [action, setAction] = useState("Suspendre le compte");
  const title = id === "R-002" ? "Faux profil" : id === "R-003" ? "Sollicitation" : "Harcèlement";

  return (
    <main className={adminPageClassName}>
      <AdminHeader />
      <div className={`${adminContentClassName} max-w-[1100px]`}>
        <Link to="/admin/reports" className={`${outlineButtonClassName} mb-[18px] text-[0.72rem]`}>← Tableau de bord</Link>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Détail du signalement {id}</h1>
        <p className="mb-[22px] text-[0.82rem] text-[#746b71]">Espace réservé · Accès et décisions journalisés</p>
        <div className="grid max-w-[1100px] grid-cols-[minmax(0,1fr)_380px] gap-[18px] max-[835px]:grid-cols-1">
          <section className="min-h-[530px] rounded-xl border border-[#eee3e7] bg-white p-[22px] max-[601px]:min-h-0">
            <label className="mb-3 block text-[0.68rem] font-bold text-[#342c31]">Type<input className={`${appInputClassName} mt-[7px] h-12 px-3`} readOnly value={title} /></label>
            <label className="mb-3 block text-[0.68rem] font-bold text-[#342c31]">Utilisateur<input className={`${appInputClassName} mt-[7px] h-12 px-3`} readOnly value={id === "R-002" ? "U-102" : id === "R-003" ? "U-103" : "U-101"} /></label>
            <label className="mb-3 block text-[0.68rem] font-bold text-[#342c31]">Statut · À traiter</label>
            <h2 className="mb-1 mt-[18px] text-base text-[#342c31]">Extrait · 10 derniers messages</h2>
            <p className="text-[0.64rem] text-[#746b71]">Aperçu anonymisé · Données de démonstration</p>
            {Array.from({ length: 10 }).map((_, index) => (
              <p className="my-[5px] text-[0.64rem] text-[#746b71]" key={index}>{String(index + 1).padStart(2, "0")} · Membre : Je préfère arrêter cette conversation.</p>
            ))}
          </section>

          <section className="min-h-[530px] rounded-xl border border-[#eee3e7] bg-white p-[22px] max-[601px]:min-h-0">
            <h2 className="mb-1 mt-[18px] text-base text-[#342c31]">Analyse et décision</h2>
            <label className="mb-3 block text-[0.68rem] font-bold text-[#342c31]">Notes internes<textarea className={`${appInputClassName} mt-[7px] h-[90px] resize-y px-3 pt-[10px]`} defaultValue="Contacts répétés après un refus explicite." /></label>
            <label className="mb-3 block text-[0.68rem] font-bold text-[#342c31]">Action de modération
              <select className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c]" value={action} onChange={(event) => setAction(event.target.value)}>
                <option>Suspendre le compte</option>
                <option>Clôturer sans sanction</option>
                <option>Demander des informations</option>
              </select>
            </label>
            <p className="text-[0.68rem] leading-[1.55] text-[#746b71]">Motivez la décision et vérifiez le contexte avant de confirmer. La clôture et la suspension sont des actions distinctes.</p>
            <button type="button" className={`${outlineButtonClassName} mt-[10px] block text-[0.68rem]`}>Clôturer sans sanction</button>
            <button type="button" className={`${primaryButtonClassName} mt-[10px] block text-[0.68rem]`}>Suspendre le compte</button>
          </section>
        </div>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
