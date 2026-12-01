import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import {
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

const steps = [
  { number: "1", label: "Identité" },
  { number: "2", label: "Intentions" },
  { number: "3", label: "Préférences" },
  { number: "4", label: "Valeurs" },
  { number: "5", label: "Présentation" },
  { number: "6", label: "Récapitulatif" },
];

export default function IdentityPage() {
  return (
    <main className="min-h-screen bg-[#fffaf8] text-[#342c31]">
      <header className="grid h-[94px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#f0e7ea] bg-white px-[22px] max-[835px]:grid-cols-[1fr_auto] max-[741px]:h-[72px] max-[741px]:px-4">
        <Link to="/" className="inline-flex items-center gap-[10px] text-[1.05rem] font-extrabold tracking-[-0.04em] text-yamoh-primary">
          <Heart size={21} fill="currentColor" />
          <span>YAMOH</span>
        </Link>
        <span className=" -ml-[440px] justify-self-start text-[0.58rem] font-bold tracking-[0.04em] text-[#7d7177] max-[835px]:hidden">VOTRE PROFIL, À VOTRE RYTHME</span>
        <button type="button" className={`${outlineButtonClassName} justify-self-end`}>Aide</button>
      </header>

      <div className="mx-auto mb-6 mt-[34px] grid min-h-[760px] w-[min(100%-64px,1180px)] grid-cols-[220px_minmax(0,820px)] gap-[42px] max-[835px]:w-[calc(100%-48px)] max-[835px]:grid-cols-[190px_minmax(0,1fr)] max-[835px]:gap-6 max-[741px]:mb-6 max-[741px]:mt-5 max-[741px]:min-h-0 max-[741px]:w-[calc(100%-32px)] max-[741px]:grid-cols-1">
        <aside className="h-[365px] rounded-[14px] border border-[#eee4e8] bg-white px-5 py-6 max-[741px]:hidden">
          <h2 className="mb-[22px] text-[1.28rem] leading-[1.22] tracking-[-0.03em] text-yamoh-primary">Votre histoire<br />commence par<br />vous.</h2>
          <ol className="m-0 list-none p-0">
            {steps.map((step) => (
              <li className={`flex min-h-[27px] items-center gap-[7px] text-[0.72rem] ${step.number === "1" ? "font-bold text-yamoh-primary" : "text-[#82767c]"}`} key={step.number}>
                <span className={`text-[0.58rem] ${step.number === "1" ? "font-bold text-yamoh-primary" : "text-[#bfc0c2]"}`}>{step.number === "1" ? "●" : "○"}</span>
                {step.number}. {step.label}
              </li>
            ))}
          </ol>
          <p className="mb-0 mt-[14px] text-[0.64rem] leading-[1.55] text-[#71676c]">Votre profil est enregistré à chaque étape. Vous pourrez le modifier ensuite.</p>
        </aside>

        <section className="h-fit min-h-[680px] rounded-[14px] border border-[#f1e9ec] bg-white px-6 pb-7 pt-[30px] max-[835px]:min-h-[650px] max-[741px]:min-h-0 max-[741px]:px-4 max-[741px]:py-6">
          <p className="mb-[10px] text-[0.58rem] font-bold tracking-[0.02em] text-yamoh-primary">CRÉER VOTRE PROFIL · ÉTAPE 1 SUR 6</p>
          <div className="mb-6 h-1 overflow-hidden rounded-full bg-[#edf0f2]" aria-label="Étape 1 sur 6">
            <span className="block h-full w-[16.66%] rounded-full bg-[#7dc8ec]" />
          </div>

          <h1 className="mb-2 text-[1.75rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Faisons connaissance.</h1>
          <p className="mb-6 text-[0.76rem] text-[#71676c]">Les informations essentielles pour faire connaissance.</p>

          <form className="flex flex-col gap-[18px]">
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Prénom<input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" name="firstName" defaultValue="Claire" /></label>
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Date de naissance<input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" name="birthDate" type="text" defaultValue="07 / 05 / 1999" /></label>
            <p className="-mt-[10px] text-[0.64rem] text-[#8b8186]">21 ans minimum. Sous réserve d’application visible.</p>
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Genre
              <select className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" name="gender" defaultValue="Femme">
                <option>Femme</option>
                <option>Homme</option>
                <option>Autre</option>
              </select>
            </label>
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Ville
              <select className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" name="city" defaultValue="Douala">
                <option>Douala</option>
                <option>Yaoundé</option>
                <option>Paris</option>
              </select>
            </label>
            <p className="-mt-[10px] text-[0.64rem] text-[#8b8186]">L’option sera proposée après votre distance sélectionnée.</p>
            <button type="button" className={outlineButtonClassName}>Voir la règle d’âge</button>
            <div className="mt-1 flex items-center gap-3">
              <Link to="/onboarding/preferences" className={primaryButtonClassName}>Continuer →</Link>
            </div>
          </form>
        </section>
      </div>
      <footer className="mx-auto mb-5 w-[calc(100%-44px)] text-[0.64rem] text-[#81767b]">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
