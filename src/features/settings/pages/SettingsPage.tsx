import { useState } from "react";
import AppHeader from "../../../components/layout/AppHeader";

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
    <main className="app-page">
      <AppHeader />
      <div className="app-content settings-layout">
        <h1>Paramètres</h1>
        <p className="app-subtitle">Votre compte, vos préférences, votre tranquillité.</p>
        <aside className="settings-menu">
          {["Compte", "Mon profil", "Préférences", "Confidentialité", "Notifications", "Vérification et sécurité"].map((item) => (
            <button type="button" key={item} className={section === item ? "active" : ""} onClick={() => setSection(item)}>{item}</button>
          ))}
        </aside>

        <section className="settings-content">
          <h2>{section}</h2>
          {section === "Compte" && (
            <>
              <label>Email<input defaultValue="claire@email.com" /></label>
              <label>Nom d’utilisateur<input defaultValue="claire_doula" /></label>
              <h3>Notifications</h3>
              <div className="setting-row"><div><strong>Demandes de connexion</strong><p>Être informé d’une nouvelle demande.</p></div><button type="button" className={`switch ${toggles.requests ? "on" : ""}`} onClick={() => toggle("requests")} aria-pressed={toggles.requests}><span /></button></div>
              <div className="setting-row"><div><strong>Messages</strong><p>Recevoir une alerte de nouveau message.</p></div><button type="button" className={`switch ${toggles.messages ? "on" : ""}`} onClick={() => toggle("messages")} aria-pressed={toggles.messages}><span /></button></div>
              <div className="setting-row"><div><strong>Likes</strong><p>Être informé quand votre profil plaît.</p></div><button type="button" className={`switch ${toggles.likes ? "on" : ""}`} onClick={() => toggle("likes")} aria-pressed={toggles.likes}><span /></button></div>
              <h3>Confidentialité</h3>
              <div className="setting-row"><div><strong>Afficher ma ville</strong><p>Votre adresse précise n’est jamais partagée.</p></div><button type="button" className={`switch ${toggles.city ? "on" : ""}`} onClick={() => toggle("city")} aria-pressed={toggles.city}><span /></button></div>
              <div className="setting-row"><div><strong>Afficher ma présence</strong><p>Permettre aux connexions de voir votre activité.</p></div><button type="button" className={`switch ${toggles.presence ? "on" : ""}`} onClick={() => toggle("presence")} aria-pressed={toggles.presence}><span /></button></div>
              <button type="button" className="primary-button">Enregistrer les modifications</button>
              <h3>Sécurité</h3>
              <button type="button" className="outline-button">Changer le mot de passe</button>
              <button type="button" className="outline-button">Sessions et appareils</button>
              <button type="button" className="outline-button">Membres bloqués</button>
              <aside className="danger-zone"><strong>Zone sensible</strong><p>Désactivez temporairement votre profil ou demandez la suppression de votre compte.</p><button type="button" className="danger-link">Désactiver mon profil</button><button type="button" className="danger-link">Supprimer mon compte</button></aside>
              <button type="button" className="outline-button">Se déconnecter</button>
            </>
          )}
          {section !== "Compte" && <p>Cette section utilise les paramètres enregistrés de votre compte YAMOH.</p>}
        </section>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
