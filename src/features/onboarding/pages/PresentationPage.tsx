import { useState, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const steps = ["Identité", "Intentions", "Préférences", "Valeurs", "Présentation", "Récapitulatif"];

export default function PresentationPage() {
  const [preview, setPreview] = useState<string | null>(null);

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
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
              <li className={index === 4 ? "active" : index < 4 ? "done" : ""} key={label}>
                <span>{index < 4 ? "✓" : index === 4 ? "●" : "○"}</span>
                {index + 1}. {label}
              </li>
            ))}
          </ol>
          <p>Votre profil est enregistré à chaque étape. Vous pourrez le modifier ensuite.</p>
        </aside>

        <section className="onboarding-content">
          <p className="onboarding-progress-label">CRÉER VOTRE PROFIL · ÉTAPE 5 SUR 6</p>
          <div className="onboarding-progress" aria-label="Étape 5 sur 6">
            <span className="filled progress-five" />
          </div>
          <h1>Quelques mots sur vous</h1>

          <form className="onboarding-form">
            <label>Un dimanche idéal ?
              <input defaultValue="Un brunch, une balade et de la musique." />
            </label>
            <label>Ce que j’apprécie...
              <input defaultValue="Les longues discussions et la spontanéité." />
            </label>
            <label>Une valeur importante...
              <input defaultValue="La sincérité, tout simplement." />
            </label>

            <fieldset className="photo-fieldset">
              <legend>Photos de profil</legend>
              <div className="photo-upload">
                {preview ? (
                  <img src={preview} alt="Prévisualisation du profil" />
                ) : (
                  <div className="photo-placeholder" aria-hidden="true">+</div>
                )}
                <label className="photo-button">
                  <span>+ Ajouter<br />une photo</span>
                  <small>JPG ou PNG<br />10 Mo maximum</small>
                  <input type="file" accept="image/png,image/jpeg" onChange={handlePhoto} />
                </label>
              </div>
            </fieldset>

            <p className="onboarding-hint">Photographies : 1/3 photos</p>
            <div className="onboarding-actions">
              <Link to="/onboarding/preferences" className="outline-button">Retour</Link>
              <button type="button" className="primary-button">Continuer →</button>
            </div>
          </form>
        </section>
      </div>
      <footer className="onboarding-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
