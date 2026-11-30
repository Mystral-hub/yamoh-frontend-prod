const features = [
  {
    number: "01",
    title: "Responsive",
    description:
      "Une mise en page qui s’adapte aux écrans mobiles, tablettes et ordinateurs.",
  },
  {
    number: "02",
    title: "Installable",
    description:
      "Un manifeste PWA permet d’ajouter l’application à l’écran d’accueil.",
  },
  {
    number: "03",
    title: "Hors ligne",
    description:
      "Un service worker met en cache les ressources essentielles de l’application.",
  },
];

export default function LandingPage() {
  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Mon application, accueil">
          <span className="brand-mark" aria-hidden="true">
            M
          </span>
          <span>Mon application</span>
        </a>
        <span className="status">
          <span className="status-dot" aria-hidden="true" />
          Prête à démarrer
        </span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <p className="eyebrow">React · TypeScript · PWA</p>
        <h1 id="hero-title">
          Une base simple,
          <br />
          <span>des idées sans limites.</span>
        </h1>
        <p className="intro">
          Votre projet front-end est prêt. Personnalisez cette page et
          construisez votre prochaine expérience web.
        </p>
        <a className="primary-link" href="#fonctionnalites">
          Découvrir le socle <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section
        className="features"
        id="fonctionnalites"
        aria-label="Fonctionnalités du socle"
      >
        {features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <span>À vous de jouer.</span>
        <span>Conçu pour le web, pensé pour tous les écrans.</span>
      </footer>
    </main>
  );
}
