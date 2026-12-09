import {
  ArrowDown,
  ArrowRight,
  Check,
  Heart,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { appImages } from "../config/images";
import "./LandingPage.css";

const highlights = [
  {
    icon: UsersRound,
    title: "De vraies affinités",
    description:
      "Rencontrez des personnes qui partagent vos envies et vos centres d’intérêt.",
    tone: "orange",
  },
  {
    icon: MessageCircleHeart,
    title: "À votre rythme",
    description:
      "Prenez le temps de faire connaissance, sans pression ni précipitation.",
    tone: "red",
  },
  {
    icon: Heart,
    title: "Un choix partagé",
    description:
      "La conversation commence quand l’envie de se découvrir est réciproque.",
    tone: "yellow",
  },
];

const steps = [
  {
    number: "01",
    title: "Créez votre profil",
    description: "Parlez de vous et de la personne que vous souhaitez rencontrer.",
  },
  {
    number: "02",
    title: "Découvrez vos affinités",
    description: "Explorez des profils qui correspondent à vos envies.",
  },
  {
    number: "03",
    title: "Faites le premier pas",
    description: "Envoyez une demande et échangez si l’intérêt est partagé.",
  },
];

function CoupleIllustration() {
  return (
    <svg
      className="lp-couple-art"
      viewBox="0 0 620 540"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="328" cy="298" rx="211" ry="207" fill="#FBDCE2" />
      <ellipse
        cx="328"
        cy="298"
        rx="221"
        ry="217"
        stroke="#F1284D"
        strokeWidth="2"
        opacity=".55"
      />
      <circle cx="454" cy="103" r="13" fill="#fff" opacity=".8" />
      <path
        d="M325 246c1-71 40-122 99-122 62 0 94 52 89 119l-19 97H340l-15-94Z"
        fill="#27191D"
      />
      <ellipse cx="421" cy="193" rx="58" ry="72" fill="#B97961" />
      <path
        d="M363 183c4-56 34-91 78-91 37 0 60 24 68 64-24-13-41-34-45-49-22 33-57 48-101 52v24Z"
        fill="#211719"
      />
      <path d="M405 254h38v44h-38z" fill="#A86855" />
      <path
        d="M345 286c27-22 53-32 82-32 48 0 91 23 119 69l32 217H324l-9-180c-1-31 8-57 30-74Z"
        fill="#FFF9F2"
      />
      <path
        d="m402 265 22 47 25-48 38 22-38 87-52-4-34-82 39-22Z"
        fill="#F4E6DD"
      />
      <path
        d="M350 304c-37 18-61 47-73 84-10 33-2 64 18 73 18 8 34-8 43-34l38-87-26-36Z"
        fill="#B97961"
      />
      <path
        d="M232 345c18-47 48-70 92-71 47-1 75 29 82 75l31 191H169l22-137c7-31 18-48 41-58Z"
        fill="#F01E46"
      />
      <path
        d="M253 264h39v49h-39z"
        transform="rotate(-7 253 264)"
        fill="#AA6B59"
      />
      <path
        d="M211 145c15-46 51-69 99-58 45 11 67 47 61 95l-15 76c-8 39-35 65-72 66-39 1-68-22-78-63l-15-59c-5-21 1-42 20-57Z"
        fill="#24191B"
      />
      <ellipse
        cx="283"
        cy="190"
        rx="56"
        ry="72"
        transform="rotate(-7 283 190)"
        fill="#C98D73"
      />
      <path
        d="M226 172c5-58 35-90 82-90 37 0 62 21 70 56-23-8-43-23-54-42-20 27-48 45-98 51v25Z"
        fill="#211719"
      />
      <path
        d="M273 195c3 2 7 2 10 0m21-4c3 2 7 2 10 0"
        stroke="#4E302D"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M284 223c9 7 20 8 29 3"
        stroke="#8E4E4C"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M201 385c29 3 57 17 81 42l46 48c11 12 11 30 0 40-11 10-28 9-39-2l-54-44c-25-20-45-44-59-72l25-12Z"
        fill="#C98D73"
      />
      <path
        d="M392 337c25 15 43 33 56 59 9 18 7 37-6 44-12 7-27-1-37-18l-37-59 24-26Z"
        fill="#B97961"
      />
      <circle cx="480" cy="280" r="24" fill="#fff" />
      <path
        d="M480 292s-12-7-12-15c0-7 9-9 12-3 3-6 12-4 12 3 0 8-12 15-12 15Z"
        fill="#F01E46"
      />
      <circle cx="139" cy="244" r="21" fill="#F01E46" />
      <path
        d="M139 255s-10-6-10-13c0-6 7-8 10-3 3-5 10-3 10 3 0 7-10 13-10 13Z"
        fill="#fff"
      />
    </svg>
  );
}

function ProfileArtwork() {
  return (
    <div className="lp-discovery-art" aria-hidden="true">
      <div className="lp-art-orbit lp-art-orbit-one" />
      <div className="lp-art-orbit lp-art-orbit-two" />
      <div className="lp-profile-card lp-profile-card-back">
        <div className="lp-profile-card-top">
          {appImages.landing.profileFirst.src ? (
            <img
              className="lp-profile-photo"
              src={appImages.landing.profileFirst.src}
              alt={appImages.landing.profileFirst.alt}
              loading="lazy"
            />
          ) : (
            <span className="lp-profile-avatar lp-profile-avatar-coral">
              <span />
            </span>
          )}
          <span className="lp-profile-heart">
            <Heart size={16} fill="currentColor" />
          </span>
        </div>
        <span className="lp-profile-line lp-profile-line-long" />
        <span className="lp-profile-line lp-profile-line-short" />
      </div>
      <div className="lp-profile-card lp-profile-card-front">
        <div className="lp-profile-card-top">
          {appImages.landing.profileSecond.src ? (
            <img
              className="lp-profile-photo"
              src={appImages.landing.profileSecond.src}
              alt={appImages.landing.profileSecond.alt}
              loading="lazy"
            />
          ) : (
            <span className="lp-profile-avatar lp-profile-avatar-gold">
              <span />
            </span>
          )}
          <span className="lp-profile-heart">
            <Heart size={16} fill="currentColor" />
          </span>
        </div>
        <span className="lp-profile-name">Une belle affinité</span>
        <span className="lp-profile-line lp-profile-line-long" />
        <span className="lp-profile-line lp-profile-line-short" />
        <span className="lp-profile-match">
          <Check size={12} strokeWidth={3} /> même envie de se rencontrer
        </span>
      </div>
      <span className="lp-art-heart lp-art-heart-one">
        <Heart size={19} fill="currentColor" />
      </span>
      <span className="lp-art-heart lp-art-heart-two">
        <Heart size={14} fill="currentColor" />
      </span>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="landing-page">
      <header className="lp-header">
        <div className="lp-header-inner">
          <Link to="/" className="lp-brand" aria-label="YAMOH, accueil">
            <span className="lp-brand-mark">
              <Heart size={21} fill="currentColor" aria-hidden="true" />
            </span>
            <span>YAMOH</span>
          </Link>

          <nav className="lp-nav" aria-label="Navigation principale">
            <a className="lp-nav-active" href="#accueil">
              Accueil
            </a>
            <a href="#approche">Comment ça marche</a>
            <a href="#rencontres">Notre approche</a>
            <a href="#securite">Sécurité</a>
          </nav>

          <div className="lp-header-actions">
            <Link to="/login" className="lp-login-link">
              Se connecter
            </Link>
            <Link to="/signup" className="lp-button lp-button-small">
              Créer mon compte
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="lp-hero" id="accueil">
          <div className="lp-hero-copy">
            <p className="lp-eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Des rencontres qui ont du sens
            </p>
            <h1>
              Et si la <span>bonne rencontre</span> commençait ici&nbsp;?
            </h1>
            <p className="lp-hero-description">
              Rencontrez des personnes qui partagent vos envies, vos valeurs et
              votre façon de voir la vie. À votre rythme, en toute confiance.
            </p>
            <div className="lp-hero-actions">
              <Link to="/signup" className="lp-button">
                <UsersRound size={17} aria-hidden="true" />
                Créer mon profil
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="lp-text-link" href="#approche">
                Découvrir YAMOH <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
            <p className="lp-age-note">
              <ShieldCheck size={16} aria-hidden="true" />
              Réservé aux adultes de 21 ans et plus
            </p>
          </div>

          <div className="lp-hero-visual">
            <div className="lp-visual-yellow" aria-hidden="true" />
            <div className="lp-visual-pink-shape" aria-hidden="true" />
            {appImages.landing.hero.src ? (
              <img
                className="lp-couple-art lp-hero-photo"
                src={appImages.landing.hero.src}
                alt={appImages.landing.hero.alt}
                fetchPriority="high"
              />
            ) : (
              <CoupleIllustration />
            )}
            <div className="lp-float-label lp-verified-label">
              <span>
                <ShieldCheck size={16} fill="currentColor" aria-hidden="true" />
              </span>
              Profils vérifiés
            </div>
            <div className="lp-float-label lp-affinity-label">
              <Heart size={20} fill="currentColor" aria-hidden="true" />
              <span>
                Des affinités,
                <br />
                naturellement
              </span>
            </div>
          </div>
        </section>

        <section className="lp-highlights" id="rencontres">
          <div className="lp-section-heading">
            <span className="lp-heading-rule" aria-hidden="true" />
            <h2>
              Une rencontre à <span>votre image</span>
            </h2>
            <span className="lp-heading-rule" aria-hidden="true" />
          </div>
          <div className="lp-highlight-grid">
            {highlights.map(({ icon: Icon, title, description, tone }) => (
              <article className="lp-highlight" key={title}>
                <span className={`lp-highlight-icon lp-tone-${tone}`}>
                  <Icon size={23} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-story">
          <div className="lp-story-inner">
            <ProfileArtwork />
            <div className="lp-story-copy">
              <p className="lp-eyebrow">Des liens qui vous ressemblent</p>
              <h2>
                Rencontrez <span>la bonne personne</span>, pas une liste de
                profils.
              </h2>
              <p>
                Ici, vos envies comptent. Décrivez ce que vous recherchez,
                découvrez des profils compatibles et laissez la rencontre se
                faire naturellement.
              </p>
              <ul className="lp-story-list">
                <li>
                  <Check size={16} aria-hidden="true" />
                  Des préférences qui reflètent vos attentes
                </li>
                <li>
                  <Check size={16} aria-hidden="true" />
                  Le respect de votre rythme et de vos choix
                </li>
              </ul>
              <Link to="/signup" className="lp-button">
                Faire connaissance <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="lp-how" id="approche">
          <div className="lp-how-heading">
            <p className="lp-eyebrow">Simplement, à votre façon</p>
            <h2>Comment ça marche&nbsp;?</h2>
          </div>
          <div className="lp-steps">
            {steps.map(({ number, title, description }) => (
              <article className="lp-step" key={number}>
                <span className="lp-step-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-closing" id="securite">
          <div className="lp-closing-content">
            <span className="lp-closing-heart">
              <Heart size={23} fill="currentColor" aria-hidden="true" />
            </span>
            <div>
              <p className="lp-eyebrow">La prochaine histoire peut commencer ici</p>
              <h2>Et si vous faisiez le premier pas&nbsp;?</h2>
            </div>
            <Link to="/signup" className="lp-button">
              Rejoindre YAMOH <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <Link to="/" className="lp-brand lp-footer-brand">
            <span className="lp-brand-mark">
              <Heart size={19} fill="currentColor" aria-hidden="true" />
            </span>
            <span>YAMOH</span>
          </Link>
          <p>Des rencontres qui ont du sens. Réservé aux 21 ans et plus.</p>
          <nav aria-label="Liens de pied de page">
            <a href="#securite">Sécurité</a>
            <a href="#approche">Comment ça marche</a>
          </nav>
          <span className="lp-footer-copy">© YAMOH</span>
        </div>
      </footer>
    </div>
  );
}
