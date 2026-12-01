import { useState, type FormEvent } from "react";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  appInputClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

const conversations = [
  { id: "amina", name: "Amina", preview: "Salut !", messages: [{ from: "them", text: "Salut ! Comment vas-tu ? J’ai vu que tu aimais aussi les voyages.", time: "10:42" }, { from: "me", text: "Bonjour ! Très bien, merci. J’aime surtout découvrir de nouvelles cultures.", time: "10:44" }, { from: "them", text: "Moi aussi ! Quel voyage t’a le plus marqué ?", time: "10:45" }] },
  { id: "alain", name: "Alain", preview: "À bientôt", messages: [{ from: "them", text: "Bonjour Claire ! Ravi de faire ta connaissance.", time: "10:42" }, { from: "me", text: "Bonjour ! Très bien, merci. J’aime surtout découvrir de nouvelles cultures.", time: "10:44" }, { from: "them", text: "Qu’aimes-tu faire pendant ton temps libre ?", time: "10:45" }] },
  { id: "nadia", name: "Nadia", preview: "Merci.", messages: [{ from: "them", text: "Salut ! Comment vas-tu ?", time: "10:42" }] },
  { id: "sarah", name: "Sarah", preview: "Bonjour !", messages: [{ from: "them", text: "Bonjour ! Heureuse de te rencontrer.", time: "10:42" }] },
];

export default function MessagesPage() {
  const [selectedId, setSelectedId] = useState("amina");
  const [draft, setDraft] = useState("");
  const selected = conversations.find((conversation) => conversation.id === selectedId) ?? conversations[0];

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    setDraft("");
  }

  return (
    <main className={`${appPageClassName} max-[601px]:pb-[74px]`}>
      <AppHeader />
      <div className={`${appContentClassName} grid grid-cols-[210px_minmax(0,1fr)] gap-[18px] max-[835px]:grid-cols-[180px_minmax(0,1fr)] max-[601px]:grid-cols-1`}>
        <h1 className="col-span-2 mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary max-[601px]:col-span-1 max-[601px]:text-[1.7rem]">Messages</h1>
        <aside className="h-fit rounded-xl border border-[#eee3e7] bg-white p-[14px] max-[601px]:grid max-[601px]:grid-cols-2">
          <label className="col-span-2 block text-[0.68rem] font-bold text-[#342c31]">Rechercher<input className={`${appInputClassName} mt-1.5 h-[38px] px-[10px]`} placeholder="Nom d'une connexion" /></label>
          {conversations.map((conversation) => (
            <button type="button" key={conversation.id} className={`mt-2 min-h-[38px] w-full rounded-lg border border-[#eadde2] px-[10px] text-left text-[0.68rem] font-bold text-yamoh-primary ${selectedId === conversation.id ? "bg-yamoh-primary-soft" : "bg-white"}`} onClick={() => setSelectedId(conversation.id)}>
              {conversation.name} · {conversation.preview}
            </button>
          ))}
        </aside>

        <section className="min-h-[580px] rounded-xl border border-[#eee3e7] bg-white p-[18px]">
          <h2 className="text-[1.05rem] text-yamoh-primary">{selected.name} · Connexion</h2>
          <p className="text-[0.64rem] text-[#347e5d]">✓ Connexion acceptée · Échanges textuels uniquement.</p>
          <p className="mb-2 mt-4 text-[0.64rem] text-[#81777c]">AUJOURD'HUI</p>
          <div className="flex flex-col gap-[10px]">
            {selected.messages.map((message, index) => (
              <article className={`max-w-[72%] rounded-[10px] px-[14px] py-3 max-[601px]:max-w-[88%] ${message.from === "me" ? "self-end bg-yamoh-primary text-white" : "self-start bg-yamoh-primary-soft text-[#342c31]"}`} key={`${message.text}-${index}`}>
                <p className="mb-0 text-[0.76rem]">{message.text}</p><time className="mt-1 block text-[0.56rem] opacity-75">{message.time} · Lu</time>
              </article>
            ))}
          </div>
          <form onSubmit={sendMessage} className="mt-5">
            <label className="block text-[0.68rem] font-bold text-[#342c31]">Votre message
              <input className={`${appInputClassName} mb-[10px] mt-1.5 h-[42px] px-3`} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="J'aimerais beaucoup t’en parler !" />
            </label>
            <button type="submit" className={`${primaryButtonClassName} text-[0.68rem]`}>Envoyer →</button>
          </form>
          <button type="button" className={`${outlineButtonClassName} mt-[10px] text-[0.68rem]`}>Signaler ou bloquer</button>
          <p className="text-[0.64rem] text-[#347e5d]">N’envoyez jamais d’argent ni d’informations sensibles.</p>
        </section>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
