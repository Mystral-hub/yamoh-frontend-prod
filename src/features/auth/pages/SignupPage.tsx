import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import SignupForm from "../components/SignupForm";

export default function SignupPage() {
  return (
    <main className="auth-page">
      <header className="auth-site-header">
        <div className="auth-header-inner">
          <Link to="/" className="brand"><Heart size={22} fill="currentColor" /><span>YAMOH</span></Link>
          <nav><a href="/#comment-ca-marche">Comment ça marche</a><a href="/#securite">Sécurité</a></nav>
          <Link to="/login" className="button button-secondary button-sm">Se connecter</Link>
        </div>
      </header>
      <div className="auth-layout">
        <aside className="auth-story">
          <img src="/yamoh-couple.jpg" alt="Rencontre autour d'un café" />
          <h2>Des rencontres qui<br />ont du sens.</h2>
          <p>Un premier pas simple, une rencontre à votre rythme.</p>
        </aside>
        <section className="auth-content signup-content">
          <h1>Rejoignez YAMOH</h1>
          <p className="auth-subtitle">Créez votre compte pour rencontrer des personnes qui partagent vos envies.</p>
          <SignupForm />
          <p className="auth-signup">J'ai déjà un compte ? <Link to="/login">Se connecter</Link></p>
          <div className="auth-privacy"><strong>Vos informations restent privées.</strong><span>Aucune conversation sans consentement accepté.</span></div>
        </section>
      </div>
      <footer className="auth-footer-bar">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}