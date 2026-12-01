import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

export default function SecurityPage() {
  return (
    <main className={`${appPageClassName} max-[601px]:pb-[74px]`}>
      <AppHeader />
      <div className={appContentClassName}>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary max-[601px]:text-[1.7rem]">Renforcez la confiance</h1>
        <p className="mb-[22px] text-[0.82rem] text-[#746b71]">Des outils pour rester libre, protégé et serein.</p>
        <div className="grid grid-cols-2 gap-[18px] max-[601px]:grid-cols-1">
          <section className="min-h-[420px] rounded-xl border border-[#eee3e7] bg-white p-5">
            <h2 className="text-[1.05rem] text-yamoh-primary">Vérification du contact</h2>
            <p className="inline-block rounded-full bg-[#edf7f1] px-[10px] py-1.5 text-[0.72rem] text-[#347e5d]">✓ Email vérifié · Contact confirmé</p>
            <h2 className="text-[1.05rem] text-yamoh-primary">Vérification d’identité</h2>
            <p className="text-[0.72rem] text-[#746b71]">Un parcours distinct de la vérification du contact. Vos documents sont accessibles uniquement aux personnes autorisées.</p>
            <ol className="text-[0.72rem] text-[#746b71]"><li>Préparez une pièce d’identité valide.</li><li>Ajoutez une photo du document ou un selfie.</li><li>Équipez la vérification des informations.</li></ol>
            <button type="button" className={primaryButtonClassName}>Commencer</button>
            <p className="text-[0.72rem] text-[#746b71]">Un badge n’est pas une garantie de comportement. Gardez les bons réflexes.</p>
          </section>
          <section className="min-h-[420px] rounded-xl border border-[#eee3e7] bg-[#fff5f7] p-5">
            <h2 className="text-[1.05rem] text-yamoh-primary">Signalement confidentiel</h2>
            <p className="text-[0.72rem] text-[#746b71]">Harcèlement · Faux profil / arnaque · Contenu inapproprié · Sollicitation · Menace · Autre</p>
            <button type="button" className={outlineButtonClassName}>Faire un signalement</button>
            <h2 className="text-[1.05rem] text-yamoh-primary">Blocage</h2>
            <p className="text-[0.72rem] text-[#746b71]">Vous ne pourrez plus voir le profil du membre ni échanger avec lui. Le membre n’est pas notifié du blocage.</p>
            <button type="button" className={outlineButtonClassName}>Gérer les membres bloqués</button>
            <p className="text-[0.72rem] text-[#746b71]">En cas de danger immédiat, contactez les services d’urgence de votre pays.</p>
          </section>
        </div>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
