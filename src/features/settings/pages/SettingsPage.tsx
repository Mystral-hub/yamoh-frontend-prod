import { useState } from "react";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  appInputClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

export default function SettingsPage() {
  const [section, setSection] = useState("Compte");
  const [toggles, setToggles] = useState({
    requests: true,
    messages: true,
    likes: false,
    city: true,
    presence: false,
  });

  function toggle(key: keyof typeof toggles) {
    setToggles((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <main className={`${appPageClassName} max-[601px]:pb-[74px]`}>
      <AppHeader />
      <div className={`${appContentClassName} grid grid-cols-[180px_minmax(0,760px)] gap-4.5 max-[835px]:grid-cols-[150px_minmax(0,1fr)] max-[601px]:grid-cols-1`}>
        <h1 className="col-span-2 mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-ink max-[601px]:col-span-1 max-[601px]:text-[1.7rem]">Paramètres</h1>
        <p className="col-span-2 mb-5.5 text-[0.82rem] text-[#746b71] max-[601px]:col-span-1">Votre compte, vos préférences, votre tranquillité.</p>
        <aside className="flex flex-col gap-2 max-[601px]:grid max-[601px]:grid-cols-2">
          {["Compte", "Mon profil", "Préférences", "Confidentialité", "Notifications", "Vérification et sécurité"].map((item) => (
            <button type="button" key={item} className={`min-h-9.5 rounded-lg border border-[#eadde2] px-3 text-left text-[0.72rem] font-bold transition-colors ${section === item ? "border-yamoh-primary/30 bg-yamoh-primary-soft text-yamoh-primary" : "bg-white text-[#51484e] hover:bg-[#fff8e8]"}`} onClick={() => setSection(item)}>{item}</button>
          ))}
        </aside>

        <section className="min-h-190 rounded-xl border border-[#eee3e7] bg-white p-5 max-[601px]:min-h-0">
          <h2 className="mb-4.5 text-[1.2rem] text-yamoh-ink">{section}</h2>
          {section === "Compte" && (
            <>
              <label className="mb-3.5 block text-[0.68rem] font-bold text-[#3d3439]">Email<input className={`${appInputClassName} mt-1.5 h-10 px-2.5`} defaultValue="claire@email.com" /></label>
              <label className="mb-3.5 block text-[0.68rem] font-bold text-[#3d3439]">Nom d’utilisateur<input className={`${appInputClassName} mt-1.5 h-10 px-2.5`} defaultValue="claire_doula" /></label>
              <h3 className="mb-2.5 mt-4.5 text-[0.9rem] text-[#342c31]">Notifications</h3>
              <div className="flex min-h-14.5 items-center justify-between gap-4"><div><strong className="text-[0.72rem] text-[#342c31]">Demandes de connexion</strong><p className="mb-0 mt-0.5 text-[0.62rem] text-[#746b71]">Être informé d’une nouvelle demande.</p></div><button type="button" className={`h-6 w-10.5 flex-[0_0_42px] rounded-full p-0.75 transition-colors ${toggles.requests ? "bg-yamoh-primary" : "bg-[#d6cfd2]"}`} onClick={() => toggle("requests")} aria-pressed={toggles.requests}><span className={`block h-4.5 w-4.5 rounded-full bg-white transition-transform ${toggles.requests ? "translate-x-4.5" : ""}`} /></button></div>
              <div className="flex min-h-14.5 items-center justify-between gap-4"><div><strong className="text-[0.72rem] text-[#342c31]">Messages</strong><p className="mb-0 mt-0.5 text-[0.62rem] text-[#746b71]">Recevoir une alerte de nouveau message.</p></div><button type="button" className={`h-6 w-10.5 flex-[0_0_42px] rounded-full p-0.75 transition-colors ${toggles.messages ? "bg-yamoh-primary" : "bg-[#d6cfd2]"}`} onClick={() => toggle("messages")} aria-pressed={toggles.messages}><span className={`block h-4.5 w-4.5 rounded-full bg-white transition-transform ${toggles.messages ? "translate-x-4.5" : ""}`} /></button></div>
              <div className="flex min-h-14.5 items-center justify-between gap-4"><div><strong className="text-[0.72rem] text-[#342c31]">Likes</strong><p className="mb-0 mt-0.5 text-[0.62rem] text-[#746b71]">Être informé quand votre profil plaît.</p></div><button type="button" className={`h-6 w-10.5 flex-[0_0_42px] rounded-full p-0.75 transition-colors ${toggles.likes ? "bg-yamoh-primary" : "bg-[#d6cfd2]"}`} onClick={() => toggle("likes")} aria-pressed={toggles.likes}><span className={`block h-4.5 w-4.5 rounded-full bg-white transition-transform ${toggles.likes ? "translate-x-4.5" : ""}`} /></button></div>
              <h3 className="mb-2.5 mt-4.5 text-[0.9rem] text-[#342c31]">Confidentialité</h3>
              <div className="flex min-h-14.5 items-center justify-between gap-4"><div><strong className="text-[0.72rem] text-[#342c31]">Afficher ma ville</strong><p className="mb-0 mt-0.5 text-[0.62rem] text-[#746b71]">Votre adresse précise n’est jamais partagée.</p></div><button type="button" className={`h-6 w-10.5 flex-[0_0_42px] rounded-full p-0.75 transition-colors ${toggles.city ? "bg-yamoh-primary" : "bg-[#d6cfd2]"}`} onClick={() => toggle("city")} aria-pressed={toggles.city}><span className={`block h-4.5 w-4.5 rounded-full bg-white transition-transform ${toggles.city ? "translate-x-4.5" : ""}`} /></button></div>
              <div className="flex min-h-14.5 items-center justify-between gap-4"><div><strong className="text-[0.72rem] text-[#342c31]">Afficher ma présence</strong><p className="mb-0 mt-0.5 text-[0.62rem] text-[#746b71]">Permettre aux connexions de voir votre activité.</p></div><button type="button" className={`h-6 w-10.5 flex-[0_0_42px] rounded-full p-0.75 transition-colors ${toggles.presence ? "bg-yamoh-primary" : "bg-[#d6cfd2]"}`} onClick={() => toggle("presence")} aria-pressed={toggles.presence}><span className={`block h-4.5 w-4.5 rounded-full bg-white transition-transform ${toggles.presence ? "translate-x-4.5" : ""}`} /></button></div>
              <button type="button" className={primaryButtonClassName}>Enregistrer les modifications</button>
              <h3 className="mb-2.5 mt-4.5 text-[0.9rem] text-[#342c31]">Sécurité</h3>
              <button type="button" className={`${outlineButtonClassName} my-2 block text-[0.72rem]`}>Changer le mot de passe</button>
              <button type="button" className={`${outlineButtonClassName} my-2 block text-[0.72rem]`}>Sessions et appareils</button>
              <button type="button" className={`${outlineButtonClassName} my-2 block text-[0.72rem]`}>Membres bloqués</button>
              <aside className="my-4.5 rounded-[10px] border border-[#f1e3cc] bg-[#fff9ed] p-4"><strong className="block text-[0.72rem] text-yamoh-ink">Zone sensible</strong><p className="block text-[0.72rem] text-[#746b71]">Désactivez temporairement votre profil ou demandez la suppression de votre compte.</p><button type="button" className="mt-2 block bg-transparent p-0 text-[0.72rem] font-bold text-[#51484e]">Désactiver mon profil</button><button type="button" className="mt-2 block bg-transparent p-0 text-[0.72rem] font-bold text-[#c62828]">Supprimer mon compte</button></aside>
              <button type="button" className={`${outlineButtonClassName} my-2 block text-[0.72rem]`}>Se déconnecter</button>
            </>
          )}
          {section !== "Compte" && <p>Cette section utilise les paramètres enregistrés de votre compte YAMOH.</p>}
        </section>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
