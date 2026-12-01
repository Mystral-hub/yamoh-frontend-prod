import { useState, type FormEvent } from "react";
import AppHeader from "../../../components/layout/AppHeader";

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
    <main className="app-page">
      <AppHeader />
      <div className="app-content messages-layout">
        <h1>Messages</h1>
        <aside className="conversation-list">
          <label>Rechercher<input placeholder="Nom d'une connexion" /></label>
          {conversations.map((conversation) => (
            <button type="button" key={conversation.id} className={selectedId === conversation.id ? "active" : ""} onClick={() => setSelectedId(conversation.id)}>
              {conversation.name} · {conversation.preview}
            </button>
          ))}
        </aside>

        <section className="conversation">
          <h2>{selected.name} · Connexion</h2>
          <p className="verified-line">✓ Connexion acceptée · Échanges textuels uniquement.</p>
          <p className="today-label">AUJOURD'HUI</p>
          <div className="message-history">
            {selected.messages.map((message, index) => (
              <article className={message.from === "me" ? "sent" : "received"} key={`${message.text}-${index}`}>
                <p>{message.text}</p><time>{message.time} · Lu</time>
              </article>
            ))}
          </div>
          <form onSubmit={sendMessage} className="message-form">
            <label>Votre message
              <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="J'aimerais beaucoup t’en parler !" />
            </label>
            <button type="submit" className="primary-button">Envoyer →</button>
          </form>
          <button type="button" className="outline-button">Signaler ou bloquer</button>
          <p className="safety-note">N’envoyez jamais d’argent ni d’informations sensibles.</p>
        </section>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
