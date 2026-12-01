import { useState } from "react";
import { Link } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";
import {
  adminContentClassName,
  adminPageClassName,
  appFooterClassName,
  outlineButtonClassName,
} from "../../../components/ui/tailwind";

const reports = [
  { id: "R-001", title: "Harcèlement", status: "À traiter" },
  { id: "R-002", title: "Faux profil", status: "En revue" },
  { id: "R-003", title: "Sollicitation", status: "À traiter" },
];

export default function AdminReportsPage() {
  const [status, setStatus] = useState("À traiter");

  return (
    <main className={adminPageClassName}>
      <AdminHeader />
      <div className={adminContentClassName}>
        <Link to="/admin" className={`${outlineButtonClassName} mb-[18px] text-[0.72rem]`}>← Tableau de bord</Link>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Signalements</h1>
        <p className="mb-[22px] text-[0.82rem] text-[#746b71]">Espace réservé · Accès et décisions journalisés</p>
        <label className="my-[18px] block max-w-[1100px] text-[0.68rem] font-bold text-[#342c31]">Filtrer les signalements
          <select className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c]" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>À traiter</option><option>En revue</option><option>Clos</option>
          </select>
        </label>
        <section className="max-w-[1100px] rounded-xl border border-[#eee3e7] bg-white p-4">
          {reports.filter((report) => status === "Clos" ? false : report.status === status).map((report) => (
            <article className="flex min-h-[92px] items-center justify-between border-b border-[#f1e9ec] py-3 last:border-b-0 max-[601px]:flex-col max-[601px]:items-start" key={report.id}>
              <div><strong className="text-[0.82rem] text-[#342c31]">{report.id} · {report.title}</strong><p className="text-[0.64rem] text-[#746b71]">{report.status}</p></div>
              <Link to={`/admin/reports/${report.id}`} className={outlineButtonClassName}>Examiner le dossier</Link>
            </article>
          ))}
          {reports.filter((report) => status === "Clos" ? false : report.status === status).length === 0 && (
            <p>Aucun signalement dans cette catégorie.</p>
          )}
        </section>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
