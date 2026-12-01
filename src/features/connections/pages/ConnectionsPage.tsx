import { useState } from "react";
import { Link } from "react-router-dom";
import AppHeader from "../../../components/layout/AppHeader";

type Tab = "received" | "sent" | "accepted";

export default function ConnectionsPage() {
  const [tab, setTab] = useState<Tab>("received");

  return (
    <main className="app-page">
      <AppHeader />
      <div className="app-content">
        <h1>Mes connexions</h1>
        <p className="app-subtitle">Un premier pas, puis une envie de partager.</p>
        <div className="tabs">
          <button type="button" className={tab === "received" ? "active" : ""} onClick={() => setTab("received")}>Demandes reçues</button>
          <button type="button" className={tab === "sent" ? "active" : ""} onClick={() => setTab("sent")}>Envoyées</button>
          <button type="button" className={tab === "accepted" ? "active" : ""} onClick={() => setTab("accepted")}>Connexions</button>
        </div>

        {tab === "received" && (
          <>
            <h2 className="section-title">Demandes reçues</h2>
            <div className="connection-grid">
              <article className="connection-card">
                <img src="/yamoh-member.jpg" alt="Portrait d'Alain" />
                <h3>Alain · 28 ans</h3><p>Demande reçue · Douala</p><p>Souhaite faire votre connaissance.</p>
                <div><button type="button" className="primary-button">Accepter</button><button type="button" className="outline-button">Ignorer</button></div>
              </article>
              <article className="connection-card">
                <img src="/yamoh-couple.jpg" alt="Portrait de Sarah" />
                <h3>Sarah · 25 ans</h3><p>Demande reçue · Douala</p><p>Souhaite faire votre connaissance.</p>
                <div><button type="button" className="primary-button">Accepter</button><button type="button" className="outline-button">Ignorer</button></div>
              </article>
            </div>
            <h2 className="section-title">Amina · Connexion</h2>
            <p>Votre demande a été acceptée. Vous pouvez maintenant échanger.</p>
            <Link to="/messages" className="primary-button">Envoyer un message</Link>
            <h2 className="section-title">Nadia · Connexion acceptée</h2>
            <Link to="/messages" className="primary-button">Envoyer un message</Link>
          </>
        )}

        {tab === "sent" && (
          <><h2 className="section-title">Demandes envoyées</h2><article className="connection-list-card"><h3>Jean-Paul</h3><p>Demande en attente · Douala</p></article><article className="connection-list-card"><h3>Nadia</h3><p>Demande acceptée</p><Link to="/messages" className="primary-button">Ouvrir la conversation</Link></article></>
        )}

        {tab === "accepted" && (
          <><h2 className="section-title">Connexions</h2><article className="connection-list-card"><h3>Amina</h3><p>Connexion acceptée</p><Link to="/messages" className="primary-button">Envoyer un message</Link></article><article className="connection-list-card"><h3>Nadia</h3><p>Connexion acceptée</p><Link to="/messages" className="primary-button">Envoyer un message</Link></article></>
        )}
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
