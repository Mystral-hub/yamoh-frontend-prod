import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="container landing-header-inner">
          <Link to="/" className="brand">
            <span className="brand-symbol">
              <Heart size={22} fill="currentColor" />
            </span>

            <span>YAMOH</span>
          </Link>

          <nav className="landing-nav">
            <a href="#about">À propos</a>
            <a href="#features">Fonctionnalités</a>
          </nav>

          <div className="header-actions">
            <Link to="/login" className="header-login">
              Connexion
            </Link>

            <Link to="/signup" className="button button-primary button-sm">
              S'inscrire
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section">
          <div className="container hero-grid">
            <div className="hero-content">
              <span className="eyebrow">
                <Sparkles size={16} />
                Des rencontres qui ont du sens
              </span>

              <h1>
                Et si la bonne rencontre
                <span className="text-primary"> commençait ici ?</span>
              </h1>

              <p className="hero-description">
                YAMOH vous aide à découvrir des personnes qui partagent
                vos centres d'intérêt, vos valeurs et votre vision.
              </p>

              <div className="hero-actions">
                <Link
                  to="/signup"
                  className="button button-primary"
                >
                  Rejoindre YAMOH
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/login"
                  className="button button-secondary"
                >
                  Déjà membre ?
                </Link>
              </div>

              <div className="hero-trust">
                <ShieldCheck size={18} />
                <span>
                  Une expérience pensée pour des rencontres
                  authentiques et responsables.
                </span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-card hero-card-main">
                <div className="hero-card-art">
                  <div className="hero-heart">
                    <Heart size={64} fill="currentColor" />
                  </div>

                  <div className="hero-orbit hero-orbit-one" />
                  <div className="hero-orbit hero-orbit-two" />
                </div>

                <div className="hero-card-caption">
                  <span>Une connexion</span>
                  <strong>Au-delà des apparences.</strong>
                </div>
              </div>

              <div className="floating-card floating-card-top">
                <Heart size={20} fill="currentColor" />
                <span>Des affinités réelles</span>
              </div>

              <div className="floating-card floating-card-bottom">
                <Users size={20} />
                <span>Une communauté à découvrir</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="container about-content">
            <span className="eyebrow">Notre vision</span>

            <h2>
              La rencontre ne devrait pas être une question
              <span className="text-primary"> de moyens.</span>
            </h2>

            <p>
              Nous croyons que chacun mérite la possibilité de rencontrer
              une personne avec laquelle partager quelque chose de vrai.
              YAMOH facilite la découverte, les affinités et les premiers
              échanges, sans imposer une manière de vivre les rencontres.
            </p>
          </div>
        </section>

        <section id="features" className="section features-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">L'expérience YAMOH</span>

              <h2>
                Une expérience simple,
                <span className="text-primary"> pensée pour vous.</span>
              </h2>

              <p>
                Découvrez les fondamentaux qui guideront
                votre expérience sur YAMOH.
              </p>
            </div>

            <div className="features-grid">
              <article className="feature-card">
                <div className="feature-icon">
                  <Heart size={24} />
                </div>

                <h3>Affinités</h3>

                <p>
                  Découvrez des profils en fonction de vos intérêts
                  et de vos préférences.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">
                  <Users size={24} />
                </div>

                <h3>Découverte</h3>

                <p>
                  Explorez une communauté de personnes qui souhaitent
                  construire des connexions.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">
                  <ShieldCheck size={24} />
                </div>

                <h3>Responsabilité</h3>

                <p>
                  Une expérience conçue avec une attention portée
                  à la sécurité et à la confidentialité.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section cta-section">
          <div className="container">
            <div className="cta-card">
              <span className="eyebrow">Votre prochaine connexion</span>

              <h2>Une nouvelle rencontre peut tout commencer.</h2>

              <p>
                Rejoignez YAMOH et commencez à découvrir
                les personnes qui vous correspondent.
              </p>

              <Link to="/signup" className="button button-light">
                Créer mon compte
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="container footer-content">
          <Link to="/" className="brand">
            <Heart size={20} fill="currentColor" />
            YAMOH
          </Link>

          <p>
            © {new Date().getFullYear()} YAMOH. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
}