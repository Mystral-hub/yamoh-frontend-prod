import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="container landing-header-inner">
          <Link to="/" className="brand">
            <Heart size={22} fill="currentColor" />
            <span>YAMOH</span>
          </Link>

          <nav className="landing-nav landing-nav-center" aria-label="Navigation principale">
            <a href="#comment-ca-marche">Comment ça marche</a>
            <a href="#securite">Sécurité</a>
          </nav>

          <div className="header-actions">
            <Link to="/login" className="button button-secondary button-sm">Se connecter</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="container hero-grid">
            <div className="hero-content">
              <p className="landing-eyebrow">DES RENCONTRES QUI ONT DU SENS</p>
              <h1>
                Et si la bonne rencontre<br />
                commençait ici ?
              </h1>
              <p className="hero-description">
                Rencontrez des personnes qui partagent vos envies, vos valeurs et votre
                façon de voir la vie. À votre rythme, en toute confiance.
              </p>
              <div className="hero-actions">
                <Link to="/signup" className="button button-primary">Créer mon compte <span aria-hidden="true">→</span></Link>
              </div>
              <p className="age-note">Réservé aux adultes de 21 ans et plus</p>
            </div>

            <div className="hero-visual">
              <img src="/yamoh-couple.jpg" alt="Deux personnes en train de partager un moment ensemble" />
              <p>Des affinités, pas un score.</p>
            </div>
          </div>
        </section>

        <section id="comment-ca-marche" className="landing-section landing-match">
          <div className="container">
            <h2>Une rencontre à votre image</h2>
            <div className="landing-feature-grid">
              <article>
                <h3>Affinités réelles</h3>
                <p>Vos préférences, vos valeurs et vos centres d'intérêt<br className="desktop-break" /> guident vos découvertes qui sont réellement partagées.</p>
              </article>
              <article>
                <h3>À votre rythme</h3>
                <p>Un profil vous plaît ? Envoyez une demande. Ils<br className="desktop-break" /> peuvent accepter, ignorer, ajuster leur connexion.</p>
              </article>
              <article>
                <h3>Un espace plus sûr</h3>
                <p>Vérification du profil, signalement confidentiel et<br className="desktop-break" /> blocage. Vous gardez le contrôle de vos échanges.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-section landing-how">
          <div className="container">
            <h2>Comment ça marche ?</h2>
            <div className="landing-steps">
              <article><strong>01</strong><h3>Créez votre profil</h3><p>Présentez ce qui vous est unique. Quelques mots, vos centres d'intérêt, rien.</p></article>
              <article><strong>02</strong><h3>Découvrez vos affinités</h3><p>Explorez des profils à Douala et ajustez vos préférences à tout moment.</p></article>
              <article><strong>03</strong><h3>Faites le premier pas</h3><p>Une demande acceptée, puis une conversation sans texte. Rien ne presse.</p></article>
            </div>
          </div>
        </section>

        <section id="securite" className="landing-security">
          <div className="container landing-security-grid">
            <h2>La confiance fait partie<br />de la rencontre.</h2>
            <ul><li>✓ 21 ans minimum, sans exception</li><li>✓ Des échanges choisis, jamais imposés</li><li>✓ Un signalement confidentiel</li><li>✓ Des préférences modifiables</li></ul>
          </div>
        </section>

        <section className="landing-faq">
          <div className="container"><h2>Avant de vous lancer</h2><details><summary>Y a-t-il un score de compatibilité ?</summary><p>Non. YAMOH vous permet de découvrir des personnes.</p></details><details><summary>Puis-je écrire à n'importe qui ?</summary><p>Les échanges commencent après une connexion acceptée.</p></details><details><summary>Comment garder le contrôle ?</summary><p>Vos paramètres restent modifiables à tout moment.</p></details></div>
        </section>

        <section className="landing-last container"><h2>La prochaine belle histoire<br />commence peut-être ici.</h2><Link to="/signup" className="button button-light">Rejoindre YAMOH</Link></section>
      </main>

      <footer className="landing-footer">
        <div className="container"><p>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</p><p>À propos · Aide · Sécurité · Premium</p><p>Confidentialité · Conditions · 24/04/2026</p></div>
      </footer>
    </div>
  );
}