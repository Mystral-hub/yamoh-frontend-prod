import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const steps = [
  { number: "1", label: "Identité" },
  { number: "2", label: "Intentions" },
  { number: "3", label: "Préférences" },
  { number: "4", label: "Valeurs" },
  { number: "5", label: "Présentation" },
  { number: "6", label: "Récapitulatif" },
];

export default function IdentityPage() {
  return (
    <main className="onboarding-page">
      <header className="onboarding-header">
        <Link to="/" className="brand">
          <Heart size={21} fill="currentColor" />
          <span>YAMOH</span>
        </Link>
        <span className="onboarding-header-label">VOTRE PROFIL, À VOTRE RYTHME</span>
        <button type="button" className="outline-button onboarding-help">Aide</button>
      </header>

      <div className="onboarding-layout">
        <aside className="onboarding-sidebar">
          <h2>Votre histoire<br />commence par<br />vous.</h2>
          <ol>
            {steps.map((step) => (
              <li className={step.number === "1" ? "active" : ""} key={step.number}>
                <span>{step.number === "1" ? "●" : "○"}</span>
                {step.number}. {step.label}
              </li>
            ))}
          </ol>
          <p>Votre profil est enregistré à chaque étape. Vous pourrez le modifier ensuite.</p>
        </aside>

        <section className="onboarding-content">
          <p className="onboarding-progress-label">CRÉER VOTRE PROFIL · ÉTAPE 1 SUR 6</p>
          <div className="onboarding-progress" aria-label="Étape 1 sur 6">
            <span className="filled" />
          </div>

          <h1>Faisons connaissance.</h1>
          <p className="onboarding-intro">Les informations essentielles pour faire connaissance.</p>

          <form className="onboarding-form">
            <label>Prénom<input name="firstName" defaultValue="Claire" /></label>
            <label>Date de naissance<input name="birthDate" type="text" defaultValue="07 / 05 / 1999" /></label>
            <p className="onboarding-hint">21 ans minimum. Sous réserve d’application visible.</p>
            <label>Genre
              <select name="gender" defaultValue="Femme">
                <option>Femme</option>
                <option>Homme</option>
                <option>Autre</option>
              </select>
            </label>
            <label>Ville
              <select name="city" defaultValue="Douala">
                <option>Douala</option>
                <option>Yaoundé</option>
                <option>Paris</option>
              </select>
            </label>
            <p className="onboarding-hint">L’option sera proposée après votre distance sélectionnée.</p>
            <button type="button" className="outline-button">Voir la règle d’âge</button>
            <div className="onboarding-actions">
              <Link to="/onboarding/preferences" className="primary-button">Continuer →</Link>
            </div>
          </form>
        </section>
      </div>

      <footer className="onboarding-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
