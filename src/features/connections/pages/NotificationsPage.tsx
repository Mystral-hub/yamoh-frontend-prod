import { useState } from "react";
import AppHeader from "../../../components/layout/AppHeader";

const notifications = [
  { id: 1, title: "Une nouvelle connexion", text: "Amina a accepté votre demande. Votre conversation peut commencer.", time: "À l'instant", unread: true },
  { id: 2, title: "Une envie de vous connaître", text: "Alain vous a envoyé une demande de connexion.", time: "Il y a 5 min", unread: true },
  { id: 3, title: "Votre profil plaît", text: "Sarah a aimé votre profil.", time: "Il y a 5 min", unread: false },
  { id: 4, title: "Un nouveau message", text: "Amina : Salut ! Comment vas-tu ?", time: "Il y a 5 min", unread: true },
  { id: 5, title: "Jean-Paul a accepté votre demande.", text: "Vous pouvez maintenant échanger des messages textuels.", time: "", unread: false, action: "Commencer la conversation" },
];

export default function NotificationsPage() {
  const [filter, setFilter] = useState("Toutes");

  const filtered = notifications.filter((item) =>
    filter === "Toutes" ? true : filter === "Non lues" ? item.unread : !item.unread,
  );

  return (
    <main className="app-page">
      <AppHeader />
      <div className="app-content notifications-layout">
        <h1>Notifications</h1>
        <div className="tabs notification-tabs">
          {["Toutes", "Non lues", "Marquer toutes comme lues"].map((label) => (
            <button type="button" key={label} className={filter === label ? "active" : ""} onClick={() => setFilter(label === "Marquer toutes comme lues" ? "Toutes" : label)}>{label}</button>
          ))}
        </div>
        <div className="notifications-list">
          {filtered.map((notification) => (
            <article key={notification.id}>
              <h2>{notification.title}</h2>
              <p>{notification.text}</p>
              {notification.time && <time>{notification.time}</time>}
              {notification.action ? <button type="button" className="primary-button">{notification.action}</button> : <button type="button" className="outline-button">Consulter →</button>}
            </article>
          ))}
        </div>
      </div>
      <footer className="app-footer">YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
