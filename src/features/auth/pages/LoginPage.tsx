import { ArrowLeft, Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import LoginForm from "../components/LoginForm";
import "./LoginPage.css";

export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-layout">
        <aside className="login-visual" aria-label="À propos de YAMOH">
          <div className="login-visual-content">
            <p className="login-visual-eyebrow editorial-kicker">
              <Sparkles size={14} />
              DES RENCONTRES QUI ONT DU SENS
            </p>
            <h1>
              La prochaine belle histoire <span>peut être la vôtre.</span>
            </h1>
            <p>
              Prenez le temps de vous découvrir. Les échanges commencent quand
              l’envie est partagée.
            </p>
          </div>
          <div className="login-visual-badge">
            <ShieldCheck size={17} />
            <span>Des rencontres à votre rythme</span>
          </div>
          <span className="login-visual-heart" aria-hidden="true">
            <Heart size={20} fill="currentColor" />
          </span>
        </aside>

        <section className="login-panel" aria-labelledby="login-title">
          <div className="login-panel-content">
            <Link className="login-brand" to="/" aria-label="YAMOH — accueil">
              <span className="login-brand-mark">
                <Heart size={20} fill="currentColor" />
              </span>
              <span>YAMOH</span>
            </Link>

            <div className="login-form-heading">
              <p className="login-form-kicker editorial-kicker">HEUREUX DE VOUS REVOIR</p>
              <h2 id="login-title">Connexion</h2>
              <p>Connectez-vous pour poursuivre votre histoire.</p>
            </div>

            <LoginForm />

            <p className="login-signup-prompt">
              Vous n’avez pas encore de compte ?{" "}
              <Link to="/signup">Créer un compte</Link>
            </p>
            <p className="login-age-note">
              YAMOH est réservé aux personnes de 21 ans et plus.
            </p>
          </div>
          <Link className="login-back-link" to="/">
            <ArrowLeft size={15} />
            Retour à l’accueil
          </Link>
        </section>
      </div>
    </main>
  );
}
