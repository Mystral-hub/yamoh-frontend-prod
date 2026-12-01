import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="state-page">
      <div className="state-card">
        <h1>Page introuvable</h1>
        <p>La page demandée n’existe pas ou a été déplacée.</p>
        <Link to="/" className="primary-button">Retour à l’accueil</Link>
      </div>
    </main>
  );
}
