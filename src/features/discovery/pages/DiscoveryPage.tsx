import { useState } from "react";
import { Link } from "react-router-dom";
import AppHeader from "../../../components/layout/AppHeader";

const profiles = [
  { id: "amina", name: "Amina", age: 27, city: "Douala", interests: "Voyages · Musique · Lecture", description: "Curieuse et souriante.", image: "/yamoh-couple.jpg" },
  { id: "jean-paul", name: "Jean-Paul", age: 29, city: "Douala", interests: "Sport · Cuisine · Musique", description: "Passionné de sport.", image: "/yamoh-member.jpg" },
  { id: "nadia", name: "Nadia", age: 26, city: "Douala", interests: "Bien-être · Voyages · Art", description: "Curieuse de la vie.", image: "/yamoh-couple.jpg" },
];

export default function DiscoveryPage() {
  const [age, setAge] = useState("21 — 35 ans");
  const [distance, setDistance] = useState("25 km");

  return (
    <main className="app-page">
      <AppHeader />
      <div className="app-content discovery-layout">
        <h1>Découvrez vos affinités</h1>
        <p className="app-subtitle">Des personnes qui partagent vos envies et votre façon de voir la vie.</p>

        <aside className="discovery-filters">
          <h2>Vos préférences</h2>
          <label>Age
            <select value={age} onChange={(event) => setAge(event.target.value)}>
              <option>21 — 35 ans</option>
              <option>36 — 45 ans</option>
              <option>46 ans et plus</option>
            </select>
          </label>
          <label>Distance
            <select value={distance} onChange={(event) => setDistance(event.target.value)}>
              <option>25 km</option>
              <option>50 km</option>
              <option>100 km</option>
            </select>
          </label>
          <label>Centres d'intérêt
            <input defaultValue="Voyages, musique, ..." />
          </label>
          <button type="button" className="primary-button">Appliquer les filtres</button>
          <button type="button" className="outline-button">Réinitialiser</button>
          <p>Aucun score de compatibilité. Découvrez les personnes au fil de leurs profils.</p>
        </aside>

        <section className="discovery-results">
          <h2>À découvrir à Douala</h2>
          <div className="profile-card-grid">
            {profiles.map((profile) => (
              <article className="profile-card" key={profile.id}>
                <img src={profile.image} alt={`Portrait de ${profile.name}`} />
                <h3>{profile.name} · {profile.age} ans</h3>
                <p>{profile.city}</p>
                <p className="profile-tags">{profile.interests}</p>
                <p>{profile.description}</p>
                <button type="button" className="primary-button">Envoyer une demande</button>
                <Link to={`/profile/${profile.id}`} className="outline-button">Voir le profil</Link>
              </article>
            ))}
          </div>
          <aside className="discovery-note">
            <strong>Une envie de faire connaissance ?</strong>
            <p>Envoyez une demande de connexion. Vous pourrez échanger uniquement si elle est acceptée.</p>
          </aside>
        </section>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
