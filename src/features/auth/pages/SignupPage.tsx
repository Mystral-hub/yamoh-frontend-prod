import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import SignupForm from "../components/SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="flex h-[92px] items-center border-b border-[#f1e8eb] bg-white max-[601px]:h-[72px]">
        <div className="mx-auto grid w-[calc(100%-96px)] grid-cols-[1fr_auto_1fr] items-center max-[900px]:w-[calc(100%-40px)] max-[900px]:grid-cols-[1fr_auto] max-[601px]:w-[calc(100%-32px)]">
          <Link to="/" className="inline-flex items-center gap-[10px] text-[1.2rem] font-extrabold tracking-[-0.04em] text-yamoh-primary"><Heart size={22} fill="currentColor" /><span>YAMOH</span></Link>
          <nav className="flex gap-3 max-[900px]:hidden">
            <a className="rounded-lg border border-[#eadde2] bg-white px-4 py-[10px] text-[0.78rem] text-[#87223f]" href="/#comment-ca-marche">Comment ça marche</a>
            <a className="rounded-lg border border-[#eadde2] bg-white px-4 py-[10px] text-[0.78rem] text-[#87223f]" href="/#securite">Sécurité</a>
          </nav>
          <Link
            to="/login"
            className="inline-flex items-center justify-self-end rounded-[14px] border border-[#eee2e7] bg-white px-4 py-[10px] text-[0.9rem] font-semibold text-[#2d2630] transition-colors hover:border-[#9e3154] max-[601px]:text-[0.72rem]"
          >
            Se connecter
          </Link>
        </div>
      </header>
      <div className="mx-auto mb-5 mt-[38px] grid min-h-[650px] w-[min(100%-96px,1120px)] grid-cols-[47%_1fr] items-center gap-12 max-[900px]:w-[min(100%-40px,650px)] max-[900px]:grid-cols-1 max-[900px]:gap-6 max-[601px]:mt-6 max-[601px]:w-[calc(100%-32px)]">
        <aside className="max-w-[520px] rounded-2xl border border-[#eadde2] bg-[#f8eef1] p-6 max-[900px]:max-w-none max-[601px]:p-[14px]">
          <img className="h-[310px] w-full rounded-[10px] object-cover max-[900px]:h-[220px] max-[601px]:h-[240px]" src="/yamoh-couple.jpg" alt="Rencontre autour d'un café" />
          <h2 className="mb-[10px] mt-[18px] text-[2rem] leading-[1.25] text-[#87223f] max-[601px]:text-[1.75rem]">Des rencontres qui<br />ont du sens.</h2>
          <p className="m-0 text-[0.82rem] text-[#74666d]">Un premier pas simple, une rencontre à votre rythme.</p>
        </aside>
        <section className="w-full max-w-[520px] justify-self-start max-[900px]:max-w-none">
          <h1 className="mb-2 text-[2.1rem] text-[#87223f] max-[601px]:text-[1.8rem]">Rejoignez YAMOH</h1>
          <p className="mb-6 text-[0.86rem] text-[#74666d]">Créez votre compte pour rencontrer des personnes qui partagent vos envies.</p>
          <SignupForm />
          <p className="my-3 mb-4 text-[0.78rem] text-[#74666d]">
            J'ai déjà un compte ?{" "}
            <Link className="font-bold text-[#87223f]" to="/login">Se connecter</Link>
          </p>
          <div className="flex max-w-[520px] flex-col rounded-[10px] bg-[#f9e8ee] px-4 py-[14px] text-[0.68rem] text-[#74666d]">
            <strong className="mb-1 text-[0.78rem] text-[#87223f]">Vos informations restent privées.</strong>
            <span>Aucune conversation sans consentement accepté.</span>
          </div>
        </section>
      </div>
      <footer className="mx-auto mb-6 mt-10 w-[calc(100%-96px)] text-[0.68rem] text-[#83777c] max-[601px]:w-[calc(100%-32px)]">
        YAMOH · Des rencontres qui ont du sens. 21 ans et plus.
      </footer>
    </main>
  );
}