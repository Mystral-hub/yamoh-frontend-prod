import { useState } from "react";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";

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
    <main className={`${appPageClassName} max-[601px]:pb-[74px]`}>
      <AppHeader />
      <div className={appContentClassName}>
        <h1 className="mb-2 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-primary max-[601px]:text-[1.7rem]">Notifications</h1>
        <div className="my-[22px] flex gap-2 max-[601px]:overflow-x-auto">
          {["Toutes", "Non lues", "Marquer toutes comme lues"].map((label) => (
            <button type="button" key={label} className={`min-h-9 min-w-max rounded-lg border border-[#eadde2] bg-white px-3 text-[0.72rem] font-bold text-yamoh-primary ${filter === label ? "bg-yamoh-primary-soft" : ""}`} onClick={() => setFilter(label === "Marquer toutes comme lues" ? "Toutes" : label)}>{label}</button>
          ))}
        </div>
        <div className="max-w-[820px]">
          {filtered.map((notification) => (
            <article className="mb-[14px] min-h-28 rounded-xl border border-[#eee3e7] bg-white p-4" key={notification.id}>
              <h2 className="mb-[5px] text-[0.9rem] text-yamoh-primary">{notification.title}</h2>
              <p className="mb-1 text-[0.72rem] text-[#746b71]">{notification.text}</p>
              {notification.time && <time className="mb-2 block text-[0.58rem] text-yamoh-text-muted">{notification.time}</time>}
              {notification.action ? <button type="button" className={`${primaryButtonClassName} text-[0.68rem]`}>{notification.action}</button> : <button type="button" className={`${outlineButtonClassName} text-[0.68rem]`}>Consulter →</button>}
            </article>
          ))}
        </div>
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
