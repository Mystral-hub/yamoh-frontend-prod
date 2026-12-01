import AppHeader from "../../../components/layout/AppHeader";

export default function SecurityPage() {
  return (
    <main className="app-page">
      <AppHeader />
      <div className="app-content">
        <h1>Renforcez la confiance</h1>
        <p className="app-subtitle">Des outils pour rester libre, protégé et serein.</p>
        <div className="security-grid">
          <section>
            <h2>Vérification du contact</h2>
            <p className="success-line">✓ Email vérifié · Contact confirmé</p>
            <h2>Vérification d’identité</h2>
            <p>Un parcours distinct de la vérification du contact. Vos documents sont accessibles uniquement aux personnes autorisées.</p>
            <ol><li>Préparez une pièce d’identité valide.</li><li>Ajoutez une photo du document ou un selfie.</li><li>Équipez la vérification des informations.</li></ol>
            <button type="button" className="primary-button">Commencer</button>
            <p>Un badge n’est pas une garantie de comportement. Gardez les bons réflexes.</p>
          </section>
          <section className="security-actions">
            <h2>Signalement confidentiel</h2>
            <p>Harcèlement · Faux profil / arnaque · Contenu inapproprié · Sollicitation · Menace · Autre</p>
            <button type="button" className="outline-button">Faire un signalement</button>
            <h2>Blocage</h2>
            <p>Vous ne pourrez plus voir le profil du membre ni échanger avec lui. Le membre n’est pas notifié du blocage.</p>
            <button type="button" className="outline-button">Gérer les membres bloqués</button>
            <p>En cas de danger immédiat, contactez les services d’urgence de votre pays.</p>
          </section>
        </div>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
