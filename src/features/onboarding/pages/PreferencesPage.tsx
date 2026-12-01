import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import {
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

const steps = [
  "Identité",
  "Intentions",
  "Préférences",
  "Valeurs",
  "Présentation",
  "Récapitulatif",
];

const interests = ["Voyages", "Musique", "Sport", "Cuisine", "Lecture", "Art", "Nature", "Cinéma", "Entrepreneuriat", "Mode"];

export default function PreferencesPage() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggleInterest(interest: string) {
    setSelected((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  }

  return (
    <main className="min-h-screen bg-[#fffaf8] text-[#342c31]">
      <header className="grid h-[94px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#f0e7ea] bg-white px-[22px] max-[835px]:grid-cols-[1fr_auto] max-[741px]:h-[72px] max-[741px]:px-4">
        <Link to="/" className="inline-flex items-center gap-[10px] text-[1.05rem] font-extrabold tracking-[-0.04em] text-yamoh-primary"><Heart size={21} fill="currentColor" /><span>YAMOH</span></Link>
        <span className="-ml-[440px] justify-self-start text-[0.58rem] font-bold tracking-[0.04em] text-[#7d7177] max-[835px]:hidden">VOTRE PROFIL, À VOTRE RYTHME</span>
        <button type="button" className={`${outlineButtonClassName} justify-self-end`}>Aide</button>
      </header>

      <div className="mx-auto mb-6 mt-[34px] grid min-h-[760px] w-[min(100%-64px,1180px)] grid-cols-[220px_minmax(0,820px)] gap-[42px] max-[835px]:w-[calc(100%-48px)] max-[835px]:grid-cols-[190px_minmax(0,1fr)] max-[835px]:gap-6 max-[741px]:mt-5 max-[741px]:min-h-0 max-[741px]:w-[calc(100%-32px)] max-[741px]:grid-cols-1">
        <aside className="h-[365px] rounded-[14px] border border-[#eee4e8] bg-white px-5 py-6 max-[741px]:hidden">
          <h2 className="mb-[22px] text-[1.28rem] leading-[1.22] tracking-[-0.03em] text-yamoh-primary">Votre histoire<br />commence par<br />vous.</h2>
          <ol className="m-0 list-none p-0">
            {steps.map((label, index) => (
              <li className={`flex min-h-[27px] items-center gap-[7px] text-[0.72rem] ${index <= 2 ? "font-bold text-yamoh-primary" : "text-[#82767c]"}`} key={label}>
                <span className={`text-[0.58rem] ${index <= 2 ? "font-bold text-yamoh-primary" : "text-[#bfc0c2]"}`}>{index < 2 ? "✓" : index === 2 ? "●" : "○"}</span>
                {index + 1}. {label}
              </li>
            ))}
          </ol>
          <p className="mb-0 mt-[14px] text-[0.64rem] leading-[1.55] text-[#71676c]">Votre profil est enregistré à chaque étape. Vous pourrez le modifier ensuite.</p>
        </aside>

        <section className="h-fit min-h-[680px] rounded-[14px] border border-[#f1e9ec] bg-white px-6 pb-7 pt-[30px] max-[835px]:min-h-[650px] max-[741px]:min-h-0 max-[741px]:px-4 max-[741px]:py-6">
          <p className="mb-[10px] text-[0.58rem] font-bold tracking-[0.02em] text-yamoh-primary">CRÉER VOTRE PROFIL · ÉTAPE 3 SUR 6</p>
          <div className="mb-6 h-1 overflow-hidden rounded-full bg-[#edf0f2]" aria-label="Étape 3 sur 6">
            <span className="block h-full w-[52%] rounded-full bg-[#7dc8ec]" />
          </div>
          <h1 className="mb-2 text-[1.75rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Vos préférences</h1>
          <p className="mb-6 text-[0.76rem] text-[#71676c]">Des repères pour découvrir, jamais un score de compatibilité.</p>

          <form className="flex flex-col gap-[18px]">
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Genre recherché
              <select className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" defaultValue="Tous les genres"><option>Tous les genres</option><option>Femmes</option><option>Hommes</option></select>
            </label>
            <div className="grid grid-cols-2 gap-4 max-[741px]:grid-cols-1">
              <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Tranche d’âge<input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" defaultValue="21 — 35 ans" /></label>
              <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Distance<input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" defaultValue="25 km" /></label>
            </div>
            <p className="-mt-[10px] text-[0.64rem] text-[#8b8186]">La borne minimum est fixée à 21 ans.</p>
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Ville<input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" defaultValue="Douala" /></label>
            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-[10px] text-[0.68rem] font-bold text-[#3d3439]">Centres d’intérêt</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <button
                    type="button"
                    className={`min-h-[34px] rounded-full border px-3 text-[0.68rem] text-yamoh-primary ${selected.includes(interest) ? "border-yamoh-primary bg-yamoh-primary-soft" : "border-[#eadde2] bg-white"}`}
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    aria-pressed={selected.includes(interest)}
                  >
                    ✓ {interest}
                  </button>
                ))}
              </div>
            </fieldset>
            <p className="-mt-[10px] text-[0.64rem] text-[#8b8186]">{selected.length} centre(s) d’intérêt sélectionné(s).</p>
            <div className="mt-1 flex items-center gap-3">
              <Link to="/onboarding/identity" className={outlineButtonClassName}>Retour</Link>
              <Link to="/onboarding/presentation" className={primaryButtonClassName}>Continuer →</Link>
            </div>
          </form>
        </section>
      </div>
      <footer className="mx-auto mb-5 w-[calc(100%-44px)] text-[0.64rem] text-[#81767b]">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
