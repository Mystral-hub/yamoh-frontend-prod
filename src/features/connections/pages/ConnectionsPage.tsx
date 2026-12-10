import { useState } from "react";
import { Link } from "react-router-dom";
import { UserRound } from "lucide-react";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

type Tab = "received" | "sent" | "accepted";

export default function ConnectionsPage() {
  const [tab, setTab] = useState<Tab>("received");

  return (
    <main className={`${appPageClassName} max-[601px]:pb-[74px]`}>
      <AppHeader />
      <div className={appContentClassName}>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-ink max-[601px]:text-[1.7rem]">Mes connexions</h1>
        <p className="mb-5.5 text-[0.82rem] text-[#746b71]">Un premier pas, puis une envie de partager.</p>
        <div className="my-5.5 flex gap-2 max-[601px]:overflow-x-auto">
          <button type="button" className={`min-h-9 rounded-lg border border-[#eadde2] bg-white px-3 text-[0.72rem] font-bold ${tab === "received" ? "bg-yamoh-primary-soft text-yamoh-primary" : "text-[#51484e]"}`} onClick={() => setTab("received")}>Demandes reçues</button>
          <button type="button" className={`min-h-9 rounded-lg border border-[#eadde2] bg-white px-3 text-[0.72rem] font-bold ${tab === "sent" ? "bg-yamoh-primary-soft text-yamoh-primary" : "text-[#51484e]"}`} onClick={() => setTab("sent")}>Envoyées</button>
          <button type="button" className={`min-h-9 rounded-lg border border-[#eadde2] bg-white px-3 text-[0.72rem] font-bold ${tab === "accepted" ? "bg-yamoh-primary-soft text-yamoh-primary" : "text-[#51484e]"}`} onClick={() => setTab("accepted")}>Connexions</button>
        </div>

        {tab === "received" && (
          <>
            <h2 className="mb-3 mt-5.5 text-[0.9rem] text-[#342c31]">Demandes reçues</h2>
            <div className="grid max-w-190 grid-cols-2 gap-4.5 max-[601px]:grid-cols-1">
              <article className="rounded-xl border border-[#eee3e7] bg-white p-4">
                <div className="grid h-42.5 w-full place-items-center rounded-lg bg-[#fff1c8] text-yamoh-primary" aria-hidden="true"><UserRound size={52} strokeWidth={1.4} /></div>
                <h3 className="mb-1 mt-2.5 text-[0.92rem] text-yamoh-ink">Alain · 28 ans</h3><p className="my-1 text-[0.68rem] text-[#746b71]">Demande reçue · Douala</p><p className="my-1 text-[0.68rem] text-[#746b71]">Souhaite faire votre connaissance.</p>
                <div className="mt-3 flex gap-2"><button type="button" className={`${primaryButtonClassName} text-[0.68rem]`}>Accepter</button><button type="button" className={`${outlineButtonClassName} text-[0.68rem]`}>Ignorer</button></div>
              </article>
              <article className="rounded-xl border border-[#eee3e7] bg-white p-4">
                <div className="grid h-42.5 w-full place-items-center rounded-lg bg-[#f6eee3] text-yamoh-primary" aria-hidden="true"><UserRound size={52} strokeWidth={1.4} /></div>
                <h3 className="mb-1 mt-2.5 text-[0.92rem] text-yamoh-ink">Sarah · 25 ans</h3><p className="my-1 text-[0.68rem] text-[#746b71]">Demande reçue · Douala</p><p className="my-1 text-[0.68rem] text-[#746b71]">Souhaite faire votre connaissance.</p>
                <div className="mt-3 flex gap-2"><button type="button" className={`${primaryButtonClassName} text-[0.68rem]`}>Accepter</button><button type="button" className={`${outlineButtonClassName} text-[0.68rem]`}>Ignorer</button></div>
              </article>
            </div>
            <h2 className="mb-3 mt-5.5 text-[0.9rem] text-[#342c31]">Amina · Connexion</h2>
            <p>Votre demande a été acceptée. Vous pouvez maintenant échanger.</p>
            <Link to="/messages" className={primaryButtonClassName}>Envoyer un message</Link>
            <h2 className="mb-3 mt-5.5 text-[0.9rem] text-[#342c31]">Nadia · Connexion acceptée</h2>
            <Link to="/messages" className={primaryButtonClassName}>Envoyer un message</Link>
          </>
        )}

        {tab === "sent" && (
          <><h2 className="mb-3 mt-5.5 text-[0.9rem] text-[#342c31]">Demandes envoyées</h2><article className="mb-3 max-w-190 rounded-xl border border-[#eee3e7] bg-white p-4"><h3 className="mb-1 mt-2.5 text-[0.92rem] text-yamoh-ink">Jean-Paul</h3><p className="my-1 text-[0.68rem] text-[#746b71]">Demande en attente · Douala</p></article><article className="mb-3 max-w-190 rounded-xl border border-[#eee3e7] bg-white p-4"><h3 className="mb-1 mt-2.5 text-[0.92rem] text-yamoh-ink">Nadia</h3><p className="my-1 text-[0.68rem] text-[#746b71]">Demande acceptée</p><Link to="/messages" className={primaryButtonClassName}>Ouvrir la conversation</Link></article></>
        )}

        {tab === "accepted" && (
          <><h2 className="mb-3 mt-5.5 text-[0.9rem] text-[#342c31]">Connexions</h2><article className="mb-3 max-w-190 rounded-xl border border-[#eee3e7] bg-white p-4"><h3 className="mb-1 mt-2.5 text-[0.92rem] text-yamoh-ink">Amina</h3><p className="my-1 text-[0.68rem] text-[#746b71]">Connexion acceptée</p><Link to="/messages" className={primaryButtonClassName}>Envoyer un message</Link></article><article className="mb-3 max-w-190 rounded-xl border border-[#eee3e7] bg-white p-4"><h3 className="mb-1 mt-2.5 text-[0.92rem] text-yamoh-ink">Nadia</h3><p className="my-1 text-[0.68rem] text-[#746b71]">Connexion acceptée</p><Link to="/messages" className={primaryButtonClassName}>Envoyer un message</Link></article></>
        )}
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
