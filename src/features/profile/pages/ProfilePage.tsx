import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

export default function ProfilePage() {
  const { id } = useParams();
  const ownProfile = !id;
  const name = ownProfile ? "Claire" : id === "jean-paul" ? "Jean-Paul" : id === "nadia" ? "Nadia" : "Amina";
  const age = ownProfile ? 27 : name === "Jean-Paul" ? 29 : name === "Nadia" ? 26 : 27;

  return (
    <main className={`${appPageClassName} max-[601px]:pb-[74px]`}>
      <AppHeader />
      <div className={`${appContentClassName} max-w-[1120px]`}>
        {!ownProfile && <Link to="/discovery" className={`${outlineButtonClassName} mb-[22px] text-[0.72rem]`}>← Retour aux découvertes</Link>}
        {ownProfile && <h1 className="mb-1 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary max-[601px]:text-[1.7rem]">Mon profil</h1>}
        {ownProfile && <p className="mb-[22px] text-[0.82rem] text-[#746b71]">Voici ce que les autres membres découvrent de vous.</p>}

        <section className="grid grid-cols-[360px_minmax(0,1fr)] gap-10 max-[835px]:grid-cols-[280px_minmax(0,1fr)] max-[601px]:grid-cols-1">
          <div>
            <img className="h-[360px] w-full rounded-xl object-cover object-center max-[601px]:h-[280px]" src="/yamoh-couple.jpg" alt={`Portrait de ${name}`} />
            {ownProfile ? (
              <>
                <p className="my-[10px] text-[0.68rem] text-[#746b71]">Photo principale · 1 / 3</p>
                <button type="button" className={`${outlineButtonClassName} mt-1.5 text-[0.72rem]`}>Modifier mes photos</button>
              </>
            ) : <span className="my-[10px] inline-flex items-center gap-1 text-[0.68rem] text-[#347e5d]"><Check size={14} /> Profil vérifié</span>}
          </div>

          <div>
            <h2 className="mb-3 text-[1.75rem] text-yamoh-primary">{name} · {age} ans · Douala</h2>
            <div className="mb-[18px] flex flex-wrap gap-2">
              <span className="rounded-full bg-yamoh-primary-soft px-[10px] py-1.5 text-[0.68rem] font-bold text-yamoh-primary">Voyages</span>
              <span className="rounded-full bg-yamoh-primary-soft px-[10px] py-1.5 text-[0.68rem] font-bold text-yamoh-primary">Musique</span>
              <span className="rounded-full bg-yamoh-primary-soft px-[10px] py-1.5 text-[0.68rem] font-bold text-yamoh-primary">Lecture</span>
            </div>
            <h3 className="mb-[5px] mt-4 text-[0.9rem] text-[#342c31]">À propos</h3>
            <p className="mb-2 text-[0.78rem] text-[#746b71]">{ownProfile ? "Les longues discussions, les découvertes et les petits bonheurs du quotidien." : "J'aime découvrir de nouvelles cultures, les longues discussions et partager de bons moments."}</p>
            <h3 className="mb-[5px] mt-4 text-[0.9rem] text-[#342c31]">{ownProfile ? "Un dimanche idéal" : "Ma personnalité"}</h3>
            <p className="mb-2 text-[0.78rem] text-[#746b71]">{ownProfile ? "Un brunch, une balade et de la musique." : "Un dimanche idéal : un brunch, une balade et de la musique."}</p>
            <h3 className="mb-[5px] mt-4 text-[0.9rem] text-[#342c31]">{ownProfile ? "Une valeur importante" : "Ce que je recherche"}</h3>
            <p className="mb-2 text-[0.78rem] text-[#746b71]">{ownProfile ? "La sincérité, tout simplement." : "Une personne sincère, curieuse et respectueuse."}</p>

            {ownProfile ? (
              <div className="mt-[18px] flex flex-col items-start gap-[10px]">
                <button type="button" className={`${primaryButtonClassName} text-[0.72rem]`}>Modifier mon profil</button>
                <button type="button" className={`${outlineButtonClassName} text-[0.72rem]`}>Vérifier mon identité</button>
                <Link to="/onboarding/preferences" className={`${outlineButtonClassName} text-[0.72rem]`}>Gérer mes préférences</Link>
              </div>
            ) : (
              <div className="mt-[18px] flex flex-col items-start gap-[10px]">
                <Link to="/messages" className={`${primaryButtonClassName} text-[0.72rem]`}>Envoyer un message</Link>
                <div className="w-full rounded-lg bg-[#f9f1f3] p-3"><p className="mb-0 text-[0.78rem] text-[#746b71]"><strong>Connexion acceptée.</strong> Vous pouvez échanger des messages.</p></div>
                <div className="flex gap-2"><button type="button" className={`${outlineButtonClassName} text-[0.72rem]`}>Signaler</button><button type="button" className={`${outlineButtonClassName} text-[0.72rem]`}>Bloquer</button></div>
              </div>
            )}
          </div>
        </section>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
