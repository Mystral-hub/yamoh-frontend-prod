import { Link } from "react-router-dom";
import { Heart, ArrowLeft } from "lucide-react";

import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <main className="auth-page">
      <div className="auth-shell">
        <Link to="/" className="auth-back">
          <ArrowLeft size={18} />
          Retour à l'accueil
        </Link>

        <section className="auth-card">
          <Link to="/" className="auth-brand">
            <Heart size={24} fill="currentColor" />
            <span>YAMOH</span>
          </Link>

          <div className="auth-heading">
            <h1>Bienvenue de nouveau.</h1>

            <p>
              Connectez-vous pour retrouver votre espace YAMOH.
            </p>
          </div>

          <LoginForm />

          <div className="auth-footer">
            <p>
              Vous n'avez pas de compte ?
              <Link to="/signup"> Créer un compte</Link>
            </p>
          </div>
        </section>

        <p className="auth-legal">
          En utilisant YAMOH, vous acceptez nos conditions d'utilisation
          et notre politique de confidentialité.
        </p>
      </div>
    </main>
  );
}