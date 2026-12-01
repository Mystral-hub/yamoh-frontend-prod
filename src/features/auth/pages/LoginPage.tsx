import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <main className="auth-page">
      <header className="auth-site-header">
        <div className="auth-header-inner">
          <Link to="/" className="brand"><Heart size={22} fill="currentColor" /><span>YAMOH</span></Link>
          <nav><a href="/#comment-ca-marche">Comment ça marche</a><a href="/#securite">Sécurité</a></nav>
          <Link to="/signup" className="button button-secondary button-sm">Créer un compte</Link>
        </div>
      </header>
      <div className="auth-layout">
        <aside className="auth-story">
          <img src="/yamoh-couple.jpg" alt="Rencontre autour d'un café" />
          <h2>Des rencontres qui<br />ont du sens.</h2>
          <p>Un premier pas simple, une rencontre à votre rythme.</p>
        </aside>
        <section className="auth-content">
          <h1>Bon retour parmi nous</h1>
          <p className="auth-subtitle">Connectez-vous pour poursuivre</p>
          <LoginForm />
          <p className="auth-signup">Pas encore de compte ? <Link to="/signup">S'inscrire</Link></p>
          <div className="auth-privacy"><strong>Vos informations restent privées.</strong><span>Aucune conversation sans consentement.</span></div>
        </section>
      </div>
      <footer className="auth-footer-bar">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}