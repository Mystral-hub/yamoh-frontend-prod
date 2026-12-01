import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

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
    <main className="onboarding-page">
      <header className="onboarding-header">
        <Link to="/" className="brand"><Heart size={21} fill="currentColor" /><span>YAMOH</span></Link>
        <span className="onboarding-header-label">VOTRE PROFIL, À VOTRE RYTHME</span>
        <button type="button" className="outline-button onboarding-help">Aide</button>
      </header>

      <div className="onboarding-layout">
        <aside className="onboarding-sidebar">
          <h2>Votre histoire<br />commence par<br />vous.</h2>
          <ol>
            {steps.map((label, index) => (
              <li className={index === 2 ? "active" : index < 2 ? "done" : ""} key={label}>
                <span>{index < 2 ? "✓" : index === 2 ? "●" : "○"}</span>
                {index + 1}. {label}
              </li>
            ))}
          </ol>
          <p>Votre profil est enregistré à chaque étape. Vous pourrez le modifier ensuite.</p>
        </aside>

        <section className="onboarding-content">
          <p className="onboarding-progress-label">CRÉER VOTRE PROFIL · ÉTAPE 3 SUR 6</p>
          <div className="onboarding-progress" aria-label="Étape 3 sur 6">
            <span className="filled progress-three" />
          </div>
          <h1>Vos préférences</h1>
          <p className="onboarding-intro">Des repères pour découvrir, jamais un score de compatibilité.</p>

          <form className="onboarding-form">
            <label>Genre recherché
              <select defaultValue="Tous les genres"><option>Tous les genres</option><option>Femmes</option><option>Hommes</option></select>
            </label>
            <div className="onboarding-two-columns">
              <label>Tranche d’âge<input defaultValue="21 — 35 ans" /></label>
              <label>Distance<input defaultValue="25 km" /></label>
            </div>
            <p className="onboarding-hint">La borne minimum est fixée à 21 ans.</p>
            <label>Ville<input defaultValue="Douala" /></label>
            <fieldset className="interest-fieldset">
              <legend>Centres d’intérêt</legend>
              <div className="interest-tags">
                {interests.map((interest) => (
                  <button
                    type="button"
                    className={selected.includes(interest) ? "selected" : ""}
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    aria-pressed={selected.includes(interest)}
                  >
                    ✓ {interest}
                  </button>
                ))}
              </div>
            </fieldset>
            <p className="onboarding-hint">{selected.length} centre(s) d’intérêt sélectionné(s).</p>
            <div className="onboarding-actions">
              <Link to="/onboarding/identity" className="outline-button">Retour</Link>
              <Link to="/onboarding/presentation" className="primary-button">Continuer →</Link>
            </div>
          </form>
        </section>
      </div>
      <footer className="onboarding-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
