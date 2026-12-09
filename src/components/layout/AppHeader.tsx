import { Link, NavLink } from "react-router-dom";
import { Heart, Settings, Bell, Compass, Users, MessageCircle, User } from "lucide-react";

export default function AppHeader() {
  const itemClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-10 min-w-max items-center justify-center gap-1.5 rounded-[10px] border border-[#f3e7e9] bg-white px-3.5 text-[0.76rem] font-semibold text-yamoh-ink transition-colors hover:text-yamoh-primary hover:bg-yamoh-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yamoh-primary/30 ${
      isActive ? "!border-yamoh-primary/20 !bg-yamoh-primary-soft !text-yamoh-primary" : ""
    }`;

  return (
    <header className="grid h-19 grid-cols-[230px_1fr_auto] items-center border-b border-[#eee6e9] bg-white px-7 max-[901px]:h-auto max-[901px]:min-h-[76px] max-[901px]:grid-cols-[1fr_auto] max-[601px]:h-[122px] max-[601px]:px-4 max-[601px]:py-3">
      <Link to="/discovery" className="inline-flex items-center gap-2.5 text-[1.15rem] font-extrabold tracking-[-0.04em] text-yamoh-primary">
        <Heart size={21} fill="currentColor" />
        <span>YAMOH</span>
      </Link>

      <nav className="flex items-center justify-center gap-2.5 max-[901px]:col-span-full max-[901px]:row-start-2 max-[901px]:justify-start max-[601px]:w-full max-[601px]:overflow-x-auto" aria-label="Navigation principale">
        <NavLink to="/discovery" className={itemClass}>Découvrir</NavLink>
        <NavLink to="/connections" className={itemClass}>Connexions</NavLink>
        <NavLink to="/messages" className={itemClass}>Messages</NavLink>
        <NavLink to="/profile" className={itemClass}>Mon profil</NavLink>
      </nav>

      <nav className="flex items-center justify-self-end gap-2.5 max-[901px]:col-start-2 max-[901px]:row-start-1" aria-label="Navigation secondaire">
        <Link to="/settings" className="inline-flex min-h-9.5 min-w-max items-center justify-center gap-1.5 rounded-lg border border-[#eadde2] bg-white px-3 text-[0.76rem] font-semibold text-yamoh-primary transition-colors hover:bg-yamoh-primary-soft max-[601px]:hidden"><Settings size={15} /> Paramètres</Link>
        <Link to="/notifications" className="inline-flex min-h-9.5 min-w-max items-center justify-center gap-1.5 rounded-lg border border-[#eadde2] bg-white px-3 text-[0.76rem] font-semibold text-yamoh-primary transition-colors hover:bg-yamoh-primary-soft"><Bell size={15} /> Notifications</Link>
      </nav>
      <nav className="fixed bottom-0 left-0 right-0 z-100 hidden h-18.5 grid-cols-5 border-t border-[#eadde2] bg-white max-[601px]:grid" aria-label="Navigation mobile">
        <NavLink to="/discovery" className={({ isActive }) => `${itemClass({ isActive })} min-h-18.5 flex-col gap-0.75 rounded-none border-0 px-0.5 pb-1.5 pt-2 text-[0.58rem]`}><Compass size={20} /><span className="leading-none">Découvrir</span></NavLink>
        <NavLink to="/connections" className={({ isActive }) => `${itemClass({ isActive })} min-h-18.5 flex-col gap-0.75 rounded-none border-0 px-0.5 pb-1.5 pt-2 text-[0.58rem]`}><Users size={20} /><span className="leading-none">Connexions</span></NavLink>
        <NavLink to="/messages" className={({ isActive }) => `${itemClass({ isActive })} min-h-18.5 flex-col gap-0.75 rounded-none border-0 px-0.5 pb-1.5 pt-2 text-[0.58rem]`}><MessageCircle size={20} /><span className="leading-none">Messages</span></NavLink>
        <NavLink to="/notifications" className={({ isActive }) => `${itemClass({ isActive })} min-h-18.5 flex-col gap-0.75 rounded-none border-0 px-0.5 pb-1.5 pt-2 text-[0.58rem]`}><Bell size={20} /><span className="leading-none">Alertes</span></NavLink>
        <NavLink to="/profile" className={({ isActive }) => `${itemClass({ isActive })} min-h-18.5 flex-col gap-0.75 rounded-none border-0 px-0.5 pb-1.5 pt-2 text-[0.58rem]`}><User size={20} /><span className="leading-none">Profil</span></NavLink>
      </nav>
    </header>
  );
}
