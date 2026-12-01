import { Link } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";
import {
  adminContentClassName,
  adminPageClassName,
  appFooterClassName,
  outlineButtonClassName,
} from "../../../components/ui/tailwind";

export default function AdminDashboardPage() {
  return (
    <main className={adminPageClassName}>
      <AdminHeader />
      <div className={adminContentClassName}>
        <p className="mb-3 text-[0.58rem] font-bold text-yamoh-primary">YAMOH / ADMIN</p>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Vue d’ensemble</h1>
        <p className="mb-[22px] text-[0.82rem] text-[#746b71]">Accès réservé aux personnes autorisées · Données de démonstration</p>

        <nav className="my-[18px] flex gap-2 max-[601px]:grid max-[601px]:grid-cols-2" aria-label="Administration">
          <Link to="/admin" className="inline-flex min-h-[38px] items-center rounded-lg border border-[#eadde2] bg-yamoh-primary-soft px-3 text-[0.72rem] font-bold text-yamoh-primary">Dashboard</Link>
          <Link to="/admin/users" className="inline-flex min-h-[38px] items-center rounded-lg border border-[#eadde2] bg-white px-3 text-[0.72rem] font-bold text-[#342c31]">Utilisateurs</Link>
          <Link to="/admin/reports" className="inline-flex min-h-[38px] items-center rounded-lg border border-[#eadde2] bg-white px-3 text-[0.72rem] font-bold text-[#342c31]">Signalements</Link>
          <Link to="/admin/verifications" className="inline-flex min-h-[38px] items-center rounded-lg border border-[#eadde2] bg-white px-3 text-[0.72rem] font-bold text-[#342c31]">Vérifications</Link>
        </nav>

        <section className="mb-7 grid grid-cols-3 gap-[18px] max-[835px]:grid-cols-1">
          <article className="min-h-[120px] rounded-xl border border-[#eee3e7] bg-white p-[18px]"><span className="text-[0.68rem] text-[#746b71]">Utilisateurs</span><strong className="mb-0.5 mt-2 block text-[1.55rem] leading-[1.1] text-yamoh-primary">2 840</strong><p className="mb-0 text-[0.68rem] text-[#746b71]">Membres inscrits</p></article>
          <article className="min-h-[120px] rounded-xl border border-[#eee3e7] bg-white p-[18px]"><span className="text-[0.68rem] text-[#746b71]">Signalements</span><strong className="mb-0.5 mt-2 block text-[1.55rem] leading-[1.1] text-yamoh-primary">12 à traiter</strong><p className="mb-0 text-[0.68rem] text-[#746b71]">File de modération</p></article>
          <article className="min-h-[120px] rounded-xl border border-[#eee3e7] bg-white p-[18px]"><span className="text-[0.68rem] text-[#746b71]">Vérifications</span><strong className="mb-0.5 mt-2 block text-[1.55rem] leading-[1.1] text-yamoh-primary">8 en attente</strong><p className="mb-0 text-[0.68rem] text-[#746b71]">Identité à examiner</p></article>
        </section>

        <section className="min-h-[390px] rounded-xl border border-[#eee3e7] bg-white p-[22px]">
          <h2 className="mb-[18px] text-[1.05rem] text-yamoh-primary">Signalements récents</h2>
          <article className="flex min-h-[72px] items-center justify-between border-b border-[#f1e9ec] max-[601px]:items-start max-[601px]:py-3"><div><strong className="text-[0.76rem] text-[#342c31]">R-001 · Harcèlement</strong><p className="mb-0 mt-1 text-[0.62rem] text-[#746b71]">À traiter · Priorité normale</p></div><Link to="/admin/reports/R-001" className={outlineButtonClassName}>Examiner</Link></article>
          <article className="flex min-h-[72px] items-center justify-between border-b border-[#f1e9ec] max-[601px]:items-start max-[601px]:py-3"><div><strong className="text-[0.76rem] text-[#342c31]">R-002 · Faux profil</strong><p className="mb-0 mt-1 text-[0.62rem] text-[#746b71]">En revue · Priorité normale</p></div><Link to="/admin/reports/R-002" className={outlineButtonClassName}>Examiner</Link></article>
          <article className="flex min-h-[72px] items-center justify-between border-b border-[#f1e9ec] max-[601px]:items-start max-[601px]:py-3"><div><strong className="text-[0.76rem] text-[#342c31]">R-003 · Sollicitation</strong><p className="mb-0 mt-1 text-[0.62rem] text-[#746b71]">À traiter · Priorité normale</p></div><Link to="/admin/reports/R-003" className={outlineButtonClassName}>Examiner</Link></article>
          <Link to="/admin/reports" className={`${outlineButtonClassName} mt-[18px] text-[0.68rem]`}>Voir tous les signalements</Link>
        </section>

        <aside className="mt-[18px] rounded-xl border border-[#f1e1e6] bg-[#fff2f5] p-5">
          <strong className="text-[0.72rem] text-yamoh-primary">Chaque décision doit être motivée.</strong>
          <p className="mb-0 text-[0.72rem] text-[#342c31]">Les documents d’identité et les extraits de conversation sont réservés aux rôles habilités. Les actes et décisions sont journalisés.</p>
        </aside>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
