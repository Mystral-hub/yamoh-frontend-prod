import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import {
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

const steps = ["Identité", "Intentions", "Préférences", "Valeurs", "Présentation", "Récapitulatif"];

export default function PresentationPage() {
  const [preview, setPreview] = useState<string | null>(null);

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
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
              <li className={`flex min-h-[27px] items-center gap-[7px] text-[0.72rem] ${index <= 4 ? "font-bold text-yamoh-primary" : "text-[#82767c]"}`} key={label}>
                <span className={`text-[0.58rem] ${index <= 4 ? "font-bold text-yamoh-primary" : "text-[#bfc0c2]"}`}>{index < 4 ? "✓" : index === 4 ? "●" : "○"}</span>
                {index + 1}. {label}
              </li>
            ))}
          </ol>
          <p className="mb-0 mt-[14px] text-[0.64rem] leading-[1.55] text-[#71676c]">Votre profil est enregistré à chaque étape. Vous pourrez le modifier ensuite.</p>
        </aside>

        <section className="h-fit min-h-[680px] rounded-[14px] border border-[#f1e9ec] bg-white px-6 pb-7 pt-[30px] max-[835px]:min-h-[650px] max-[741px]:min-h-0 max-[741px]:px-4 max-[741px]:py-6">
          <p className="mb-[10px] text-[0.58rem] font-bold tracking-[0.02em] text-yamoh-primary">CRÉER VOTRE PROFIL · ÉTAPE 5 SUR 6</p>
          <div className="mb-6 h-1 overflow-hidden rounded-full bg-[#edf0f2]" aria-label="Étape 5 sur 6">
            <span className="block h-full w-[82%] rounded-full bg-[#7dc8ec]" />
          </div>
          <h1 className="mb-2 text-[1.75rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Quelques mots sur vous</h1>

          <form className="flex flex-col gap-[18px]">
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Un dimanche idéal ?
              <input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" defaultValue="Un brunch, une balade et de la musique." />
            </label>
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Ce que j’apprécie...
              <input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" defaultValue="Les longues discussions et la spontanéité." />
            </label>
            <label className="flex flex-col text-[0.68rem] font-bold text-[#3d3439]">Une valeur importante...
              <input className="mt-[7px] h-12 w-full rounded-lg border border-[#e1dadd] bg-white px-3 text-[#71676c] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" defaultValue="La sincérité, tout simplement." />
            </label>

            <fieldset className="m-0 border-0 p-0">
              <legend className="mb-[10px] text-[0.68rem] font-bold text-[#3d3439]">Photos de profil</legend>
              <div className="flex items-center gap-3 max-[741px]:items-start">
                {preview ? (
                  <img className="h-[230px] w-[190px] rounded-[10px] bg-[#f6edf0] object-cover max-[741px]:h-[190px] max-[741px]:w-[150px]" src={preview} alt="Prévisualisation du profil" />
                ) : (
                  <div className="grid h-[230px] w-[190px] place-items-center rounded-[10px] bg-[#f6edf0] text-[2.5rem] text-yamoh-primary max-[741px]:h-[190px] max-[741px]:w-[150px]" aria-hidden="true">+</div>
                )}
                <label className="grid min-h-[62px] min-w-[210px] content-center cursor-pointer rounded-lg bg-[#fffaf8] px-3 py-[10px] text-yamoh-primary max-[741px]:min-w-[150px]">
                  <span className="leading-[1.25]">+ Ajouter<br />une photo</span>
                  <small className="mt-1 text-[0.58rem] font-normal text-[#71676c]">JPG ou PNG<br />10 Mo maximum</small>
                  <input className="hidden" type="file" accept="image/png,image/jpeg" onChange={handlePhoto} />
                </label>
              </div>
            </fieldset>

            <p className="-mt-[10px] text-[0.64rem] text-[#8b8186]">Photographies : 1/3 photos</p>
            <div className="mt-1 flex items-center gap-3">
              <Link to="/onboarding/preferences" className={outlineButtonClassName}>Retour</Link>
              <button type="button" className={primaryButtonClassName}>Continuer →</button>
            </div>
          </form>
        </section>
      </div>
      <footer className="mx-auto mb-5 w-[calc(100%-44px)] text-[0.64rem] text-[#81767b]">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
