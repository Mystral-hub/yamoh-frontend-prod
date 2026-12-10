import { ArrowLeft, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SignupForm from "../components/SignupForm";
import "./SignupPage.css";

export default function SignupPage() {
  return (
    <main className="signup-page">
      <div className="signup-layout">
        <aside className="signup-intro">
          <Link className="signup-brand" to="/" aria-label="YAMOH — accueil">
            <span className="signup-brand-mark">
              <Heart size={20} fill="currentColor" />
            </span>
            <span>YAMOH</span>
          </Link>

          <div className="signup-intro-copy">
            <p className="signup-eyebrow editorial-kicker">
              <Sparkles size={14} />
              DES RENCONTRES QUI ONT DU SENS
            </p>
            <h1>
              Et si une belle histoire <span>commençait ici&nbsp;?</span>
            </h1>
            <p className="signup-intro-description">
              Créez votre profil, découvrez des personnes qui partagent vos
              envies et avancez à votre rythme.
            </p>
          </div>

          <div className="signup-promise">
            <div className="signup-promise-icon">
              <ShieldCheck size={19} />
            </div>
            <div>
              <strong>Un espace pensé pour des rencontres sincères</strong>
              <p>Vos échanges commencent uniquement quand l’envie est partagée.</p>
            </div>
          </div>

          <span className="signup-age-badge">Réservé aux personnes de 21 ans et plus</span>
          <Heart className="signup-decoration-heart" size={36} fill="currentColor" aria-hidden="true" />
          <span className="signup-decoration-orb" aria-hidden="true" />
        </aside>

        <section className="signup-form-panel" aria-labelledby="signup-title">
          <div className="signup-form-heading">
            <p className="signup-form-kicker editorial-kicker">VOTRE HISTOIRE, À VOTRE RYTHME</p>
            <h2 id="signup-title">Créer mon compte</h2>
            <p>Quelques informations pour faire le premier pas.</p>
          </div>

          <SignupForm />

          <p className="signup-login-prompt">
            Vous avez déjà un compte ? <Link to="/login">Se connecter</Link>
          </p>
          <p className="signup-privacy-note">
            En créant un compte, vous acceptez nos conditions d’utilisation et
            notre politique de confidentialité.
          </p>
          <Link className="signup-back-link" to="/">
            <ArrowLeft size={15} />
            Retour à l’accueil
          </Link>
        </section>
      </div>
    </main>
  );
}
