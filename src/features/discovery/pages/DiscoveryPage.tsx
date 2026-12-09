import { useState } from "react";
import { Link } from "react-router-dom";
import { appImages } from "../../../config/images";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

const profiles = [
  { id: "amina", name: "Amina", age: 27, city: "Douala", interests: "Voyages · Musique · Lecture", description: "Curieuse et souriante.", image: appImages.discovery.amina },
  { id: "jean-paul", name: "Jean-Paul", age: 29, city: "Douala", interests: "Sport · Cuisine · Musique", description: "Passionné de sport.", image: appImages.discovery.jeanPaul },
  { id: "nadia", name: "Nadia", age: 26, city: "Douala", interests: "Bien-être · Voyages · Art", description: "Curieuse de la vie.", image: appImages.discovery.nadia },
];

export default function DiscoveryPage() {
  const [age, setAge] = useState("21 — 35 ans");
  const [distance, setDistance] = useState("25 km");

  return (
    <main className={`${appPageClassName} max-[601px]:pb-[74px]`}>
      <AppHeader />
      <div className={`${appContentClassName} grid grid-cols-[180px_minmax(0,1fr)] gap-x-5 max-[601px]:grid-cols-1`}>
        <h1 className="col-span-2 mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary max-[601px]:col-span-1 max-[601px]:text-[1.7rem]">Découvrez vos affinités</h1>
        <p className="col-span-2 mb-5.5 text-[0.82rem] text-[#746b71] max-[601px]:col-span-1">Des personnes qui partagent vos envies et votre façon de voir la vie.</p>

        <aside className="min-h-105 self-start rounded-xl border border-[#eee3e7] bg-white p-4.5 max-[601px]:mb-4.5">
          <h2 className="mb-4 text-[0.82rem] text-yamoh-primary">Vos préférences</h2>
          <label className="mb-3.5 block text-[0.68rem] font-bold text-[#3d3439]">Age
            <select className="mt-1.5 h-10 w-full rounded-lg border border-[#e1dadd] bg-white px-2.5 text-[#71676c]" value={age} onChange={(event) => setAge(event.target.value)}>
              <option>21 — 35 ans</option>
              <option>36 — 45 ans</option>
              <option>46 ans et plus</option>
            </select>
          </label>
          <label className="mb-3.5 block text-[0.68rem] font-bold text-[#3d3439]">Distance
            <select className="mt-1.5 h-10 w-full rounded-lg border border-[#e1dadd] bg-white px-2.5 text-[#71676c]" value={distance} onChange={(event) => setDistance(event.target.value)}>
              <option>25 km</option>
              <option>50 km</option>
              <option>100 km</option>
            </select>
          </label>
          <label className="mb-3.5 block text-[0.68rem] font-bold text-[#3d3439]">Centres d'intérêt
            <input className="mt-1.5 h-10 w-full rounded-lg border border-[#e1dadd] bg-white px-2.5 text-[#71676c]" defaultValue="Voyages, musique, ..." />
          </label>
          <button type="button" className={`${primaryButtonClassName} mb-2 w-full text-[0.68rem]`}>Appliquer les filtres</button>
          <button type="button" className={`${outlineButtonClassName} mb-2 w-full text-[0.68rem]`}>Réinitialiser</button>
          <p className="text-[0.58rem] leading-normal text-[#83787d]">Aucun score de compatibilité. Découvrez les personnes au fil de leurs profils.</p>
        </aside>

        <section>
          <h2 className="mb-3.5 text-[0.84rem] text-[#342c31]">À découvrir à Douala</h2>
          <div className="grid grid-cols-3 gap-4.5 max-[835px]:grid-cols-2 max-[601px]:grid-cols-1">
            {profiles.map((profile) => (
              <article className="min-h-102.5 rounded-xl border border-[#eee3e7] bg-white p-3.5" key={profile.id}>
                <img className="h-47.5 w-full rounded-lg object-cover" src={profile.image.src} alt={profile.image.alt} />
                <h3 className="mb-1 mt-3 text-[1.05rem] text-yamoh-primary">{profile.name} · {profile.age} ans</h3>
                <p className="my-1 text-[0.68rem] text-[#746b71]">{profile.city}</p>
                <p className="my-1 text-[0.68rem] font-bold text-yamoh-primary">{profile.interests}</p>
                <p className="my-1 text-[0.68rem] text-[#746b71]">{profile.description}</p>
                <button type="button" className={`${primaryButtonClassName} mt-2 w-full text-[0.68rem]`}>Envoyer une demande</button>
                <Link to={`/profile/${profile.id}`} className={`${outlineButtonClassName} mt-2 w-full text-[0.68rem]`}>Voir le profil</Link>
              </article>
            ))}
          </div>
          <aside className="mt-4.5 rounded-xl border border-[#f1e7ea] bg-white p-5 text-[#342c31]">
            <strong className="text-yamoh-primary">Une envie de faire connaissance ?</strong>
            <p className="mb-0 mt-1 text-[0.68rem] text-[#746b71]">Envoyez une demande de connexion. Vous pourrez échanger uniquement si elle est acceptée.</p>
          </aside>
        </section>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
