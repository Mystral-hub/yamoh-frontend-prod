import { Link } from "react-router-dom";
import { primaryButtonClassName } from "../components/ui/tailwind";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#fffaf8] p-6">
      <div className="flex min-h-[220px] w-full max-w-[620px] flex-col items-start justify-center rounded-xl border border-[#eee3e7] bg-white p-[34px]">
        <h1 className="mb-2 text-[2rem] text-yamoh-primary">Page introuvable</h1>
        <p className="mb-[18px] text-[0.86rem] text-[#746b71]">La page demandée n’existe pas ou a été déplacée.</p>
        <Link to="/" className={primaryButtonClassName}>Retour à l’accueil</Link>
      </div>
    </main>
  );
}
