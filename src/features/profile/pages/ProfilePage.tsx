import { Link, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import AppHeader from "../../../components/layout/AppHeader";

export default function ProfilePage() {
  const { id } = useParams();
  const ownProfile = !id;
  const name = ownProfile ? "Claire" : id === "jean-paul" ? "Jean-Paul" : id === "nadia" ? "Nadia" : "Amina";
  const age = ownProfile ? 27 : name === "Jean-Paul" ? 29 : name === "Nadia" ? 26 : 27;

  return (
    <main className="app-page">
      <AppHeader />
      <div className="app-content profile-page-layout">
        {!ownProfile && <Link to="/discovery" className="outline-button profile-back">← Retour aux découvertes</Link>}
        {ownProfile && <h1>Mon profil</h1>}
        {ownProfile && <p className="app-subtitle">Voici ce que les autres membres découvrent de vous.</p>}

        <section className="profile-detail">
          <div className="profile-photo">
            <img src={ownProfile ? "/yamoh-couple.jpg" : "/yamoh-couple.jpg"} alt={`Portrait de ${name}`} />
            {ownProfile ? <p>Photo principale · 1 / 3</p> : <span className="verified"><Check size={14} /> Profil vérifié</span>}
            {ownProfile && <button type="button" className="outline-button">Modifier mes photos</button>}
          </div>

          <div className="profile-information">
            <h2>{name} · {age} ans · Douala</h2>
            <div className="profile-interest-list"><span>Voyages</span><span>Musique</span><span>Lecture</span></div>
            <h3>À propos</h3>
            <p>{ownProfile ? "Les longues discussions, les découvertes et les petits bonheurs du quotidien." : "J'aime découvrir de nouvelles cultures, les longues discussions et partager de bons moments."}</p>
            <h3>{ownProfile ? "Un dimanche idéal" : "Ma personnalité"}</h3>
            <p>{ownProfile ? "Un brunch, une balade et de la musique." : "Un dimanche idéal : un brunch, une balade et de la musique."}</p>
            <h3>{ownProfile ? "Une valeur importante" : "Ce que je recherche"}</h3>
            <p>{ownProfile ? "La sincérité, tout simplement." : "Une personne sincère, curieuse et respectueuse."}</p>

            {ownProfile ? (
              <div className="profile-actions">
                <button type="button" className="primary-button">Modifier mon profil</button>
                <button type="button" className="outline-button">Vérifier mon identité</button>
                <Link to="/onboarding/preferences" className="outline-button">Gérer mes préférences</Link>
              </div>
            ) : (
              <div className="profile-actions">
                <Link to="/messages" className="primary-button">Envoyer un message</Link>
                <div className="profile-safety"><p><strong>Connexion acceptée.</strong> Vous pouvez échanger des messages.</p></div>
                <div><button type="button" className="outline-button">Signaler</button><button type="button" className="outline-button">Bloquer</button></div>
              </div>
            )}
          </div>
        </section>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
