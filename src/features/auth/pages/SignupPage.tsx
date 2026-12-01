import { Link } from "react-router-dom";
import { Heart, ArrowLeft } from "lucide-react";

import SignupForm from "../components/SignupForm";

export default function SignupPage() {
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
            <h1>Rejoignez YAMOH.</h1>

            <p>
              Créez votre compte et commencez à découvrir
              de nouvelles connexions.
            </p>
          </div>

          <SignupForm />

          <div className="auth-footer">
            <p>
              Vous avez déjà un compte ?
              <Link to="/login"> Connexion</Link>
            </p>
          </div>
        </section>

        <p className="auth-legal">
          YAMOH est destiné aux personnes âgées de 21 ans et plus.
        </p>
      </div>
    </main>
  );
}