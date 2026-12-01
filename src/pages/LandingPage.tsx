import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-[#342c31]">
      <header className="relative h-[94px] border-b border-[#f1eaf0] bg-white max-[835px]:h-[82px] max-[601px]:h-[72px]">
        <div className="mx-auto grid min-h-[94px] w-[min(100%-68px,1372px)] grid-cols-[1fr_auto_1fr] items-center gap-6 max-[835px]:min-h-[82px] max-[835px]:w-[calc(100%-48px)] max-[601px]:min-h-[72px] max-[601px]:w-[calc(100%-32px)] max-[601px]:grid-cols-[1fr_auto]">
          <Link to="/" className="inline-flex items-center gap-[10px] text-[1.05rem] font-extrabold tracking-[-0.025em] text-yamoh-primary">
            <Heart size={18} fill="currentColor" />
            <span>YAMOH</span>
          </Link>

          <nav className="flex items-center gap-[10px] max-[601px]:hidden" aria-label="Navigation principale">
            <a className="inline-flex min-h-[38px] items-center rounded-lg border border-[#ede3e7] bg-white px-[15px] text-[0.78rem] font-medium text-[#7a2a46]" href="#comment-ca-marche">Comment ça marche</a>
            <a className="inline-flex min-h-[38px] items-center rounded-lg border border-[#ede3e7] bg-white px-[15px] text-[0.78rem] font-medium text-[#7a2a46]" href="#securite">Sécurité</a>
          </nav>

          <div className="justify-self-end">
            <Link to="/login" className="inline-flex min-h-[38px] items-center justify-center rounded-lg border border-[#e5d9df] bg-white px-[14px] text-[0.78rem] font-semibold text-[#7a2a46] transition-colors hover:border-yamoh-primary max-[601px]:min-h-9">
              Se connecter
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="min-h-[430px] bg-white px-0 pb-[38px] pt-6 max-[601px]:pb-[26px] max-[601px]:pt-[38px]">
          <div className="mx-auto grid min-h-[368px] w-[min(100%-68px,1372px)] grid-cols-[49%_51%] items-start gap-[30px] max-[835px]:w-[calc(100%-48px)] max-[835px]:grid-cols-1 max-[601px]:min-h-0 max-[601px]:w-[calc(100%-32px)]">
            <div className="max-w-[560px] pt-11 max-[601px]:pt-0">
              <p className="mb-[18px] text-[0.64rem] font-bold leading-none tracking-[0.06em] text-[#8f344f]">DES RENCONTRES QUI ONT DU SENS</p>
              <h1 className="mb-[14px] text-[3.15rem] leading-[1.12] tracking-[-0.055em] text-yamoh-primary max-[835px]:text-[2.7rem] max-[601px]:text-[2.35rem]">
                Et si la bonne rencontre<br />
                commençait ici ?
              </h1>
              <p className="m-0 max-w-[470px] text-[0.86rem] leading-[1.7] text-[#746b71] max-[601px]:text-[0.82rem]">
                Rencontrez des personnes qui partagent vos envies, vos valeurs et votre
                façon de voir la vie. À votre rythme, en toute confiance.
              </p>
              <div className="mt-6">
                <Link to="/signup" className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-lg bg-yamoh-primary px-4 text-[0.78rem] leading-none text-white transition-colors hover:bg-yamoh-primary-hover">
                  Créer mon compte <span aria-hidden="true">→</span>
                </Link>
              </div>
              <p className="mb-0 mt-[10px] text-[0.63rem] text-[#8b8286]">Réservé aux adultes de 21 ans et plus</p>
            </div>

            <div className="grid min-h-[350px] content-start justify-items-start max-[601px]:mt-[18px] max-[601px]:min-h-[260px]">
              <img className="h-[338px] w-[660px] rounded-[11px] border border-[#eadde2] object-cover object-[50%_44%] max-[835px]:w-full max-[601px]:h-[230px]" src="/yamoh-couple.jpg" alt="Deux personnes en train de partager un moment ensemble" />
              <p className="mb-0 mt-[9px] text-[0.64rem] text-[#61575c]">Des affinités, pas un score.</p>
            </div>
          </div>
        </section>

        <section id="comment-ca-marche" className="min-h-[260px] bg-white pb-[30px] pt-8 max-[601px]:px-4">
          <div className="mx-auto w-[min(100%-68px,1372px)] max-[835px]:w-[calc(100%-48px)] max-[601px]:w-full">
            <h2 className="mb-[22px] text-[1.85rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Une rencontre à votre image</h2>
            <div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-1 max-[601px]:grid-cols-1">
              <article className="min-h-28 rounded-[11px] bg-[#fbf7f8] px-5 py-[18px]">
                <h3 className="mb-[7px] text-[0.86rem] leading-[1.2] text-yamoh-primary">Affinités réelles</h3>
                <p className="m-0 text-[0.72rem] leading-[1.55] text-[#71676c]">Vos préférences, vos valeurs et vos centres d'intérêt guident vos découvertes qui sont réellement partagées.</p>
              </article>
              <article className="min-h-28 rounded-[11px] bg-[#fbf7f8] px-5 py-[18px]">
                <h3 className="mb-[7px] text-[0.86rem] leading-[1.2] text-yamoh-primary">À votre rythme</h3>
                <p className="m-0 text-[0.72rem] leading-[1.55] text-[#71676c]">Un profil vous plaît ? Envoyez une demande. Ils peuvent accepter, ignorer, ajuster leur connexion.</p>
              </article>
              <article className="min-h-28 rounded-[11px] bg-[#fbf7f8] px-5 py-[18px]">
                <h3 className="mb-[7px] text-[0.86rem] leading-[1.2] text-yamoh-primary">Un espace plus sûr</h3>
                <p className="m-0 text-[0.72rem] leading-[1.55] text-[#71676c]">Vérification du profil, signalement confidentiel et blocage. Vous gardez le contrôle de vos échanges.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="min-h-[310px] bg-[#fffaf8] pb-11 pt-7">
          <div className="mx-auto w-[min(100%-68px,1372px)] max-[835px]:w-[calc(100%-48px)] max-[601px]:w-[calc(100%-32px)]">
            <h2 className="mb-5 text-[1.85rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Comment ça marche ?</h2>
            <div className="grid grid-cols-3 gap-6 max-[900px]:grid-cols-1 max-[601px]:grid-cols-1">
              <article className="min-h-28">
                <strong className="mb-2 block h-6 text-[1.05rem] text-yamoh-primary">01</strong>
                <h3 className="mb-2 text-[0.86rem] text-yamoh-primary">Créez votre profil</h3>
                <p className="max-w-80 text-[0.72rem] leading-[1.55] text-[#71676c]">Présentez ce qui vous est unique. Quelques mots, vos centres d'intérêt, rien.</p>
              </article>
              <article className="min-h-28">
                <strong className="mb-2 block h-6 text-[1.05rem] text-yamoh-primary">02</strong>
                <h3 className="mb-2 text-[0.86rem] text-yamoh-primary">Découvrez vos affinités</h3>
                <p className="max-w-80 text-[0.72rem] leading-[1.55] text-[#71676c]">Explorez des profils à Douala et ajustez vos préférences à tout moment.</p>
              </article>
              <article className="min-h-28">
                <strong className="mb-2 block h-6 text-[1.05rem] text-yamoh-primary">03</strong>
                <h3 className="mb-2 text-[0.86rem] text-yamoh-primary">Faites le premier pas</h3>
                <p className="max-w-80 text-[0.72rem] leading-[1.55] text-[#71676c]">Une demande acceptée, puis une conversation sans texte. Rien ne presse.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="securite" className="bg-white py-[38px]">
          <div className="mx-auto grid min-h-[210px] w-[min(100%-68px,1372px)] grid-cols-2 items-center rounded-xl border border-[#f2e6ea] bg-[#faf0f3] px-[34px] py-7 max-[835px]:w-[calc(100%-48px)] max-[601px]:grid-cols-1 max-[601px]:gap-5 max-[601px]:px-5 max-[601px]:py-6">
            <h2 className="text-[1.85rem] leading-[1.28] text-yamoh-primary">La confiance fait partie<br />de la rencontre.</h2>
            <ul className="list-none p-0 text-[0.76rem] leading-[2.15] text-[#7a2442]">
              <li>✓ 21 ans minimum, sans exception</li>
              <li>✓ Des échanges choisis, jamais imposés</li>
              <li>✓ Un signalement confidentiel</li>
              <li>✓ Des préférences modifiables</li>
            </ul>
          </div>
        </section>

        <section className="min-h-[350px] bg-[#fffaf8] pb-6 pt-[34px]">
          <div className="mx-auto w-[min(100%-68px,1372px)] max-[835px]:w-[calc(100%-48px)] max-[601px]:w-[calc(100%-32px)]">
            <h2 className="mb-4 text-[1.85rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary">Avant de vous lancer</h2>
            <details className="min-h-[66px] border-b border-[#eee8eb] py-[10px]">
              <summary className="cursor-pointer text-[0.82rem] font-bold text-[#2d2630]">Y a-t-il un score de compatibilité ?</summary>
              <p className="mb-0 mt-[5px] text-[0.72rem] text-[#71676c]">Non. YAMOH vous permet de découvrir des personnes.</p>
            </details>
            <details className="min-h-[66px] border-b border-[#eee8eb] py-[10px]">
              <summary className="cursor-pointer text-[0.82rem] font-bold text-[#2d2630]">Puis-je écrire à n'importe qui ?</summary>
              <p className="mb-0 mt-[5px] text-[0.72rem] text-[#71676c]">Les échanges commencent après une connexion acceptée.</p>
            </details>
            <details className="min-h-[66px] border-b border-[#eee8eb] py-[10px]">
              <summary className="cursor-pointer text-[0.82rem] font-bold text-[#2d2630]">Comment garder le contrôle ?</summary>
              <p className="mb-0 mt-[5px] text-[0.72rem] text-[#71676c]">Vos paramètres restent modifiables à tout moment.</p>
            </details>
          </div>
        </section>

        <section className="mx-auto my-[38px] min-h-[170px] w-[min(100%-68px,1372px)] rounded-xl bg-yamoh-primary p-[34px] text-white max-[835px]:w-[calc(100%-48px)] max-[601px]:w-[calc(100%-32px)] max-[601px]:px-5">
          <h2 className="mb-[18px] text-[1.85rem] leading-[1.22] text-white">La prochaine belle histoire<br />commence peut-être ici.</h2>
          <Link to="/signup" className="inline-flex min-h-[38px] items-center justify-center rounded-lg bg-white px-4 text-[0.78rem] text-yamoh-primary">Rejoindre YAMOH</Link>
        </section>
      </main>

      <footer className="min-h-[182px] border-t border-[#efe7ea] bg-white text-[0.64rem] text-[#80767b]">
        <div className="mx-auto w-[min(100%-68px,1372px)] pt-6 leading-[1.85] max-[835px]:w-[calc(100%-48px)] max-[601px]:w-[calc(100%-32px)]">
          <p className="mb-1">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</p>
          <p className="mb-1">À propos · Aide · Sécurité · Premium</p>
          <p className="mb-1">Confidentialité · Conditions · 24/04/2026</p>
        </div>
      </footer>
    </div>
  );
}