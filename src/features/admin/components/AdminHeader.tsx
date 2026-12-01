import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import {
  adminHeaderClassName,
  outlineButtonClassName,
} from "../../../components/ui/tailwind";

export default function AdminHeader() {
  return (
    <header className={adminHeaderClassName}>
      <Link to="/admin" className="inline-flex items-center gap-[10px] text-[1.05rem] font-extrabold tracking-[-0.04em] text-yamoh-primary">
        <Heart size={21} fill="currentColor" />
        <span>YAMOH</span>
      </Link>
      <span className="-ml-[380px] justify-self-start text-[0.58rem] font-bold tracking-[0.04em] text-[#746b71] max-[835px]:hidden">ESPACE ADMINISTRATION</span>
      <button type="button" className={`${outlineButtonClassName} justify-self-end`}>Aide</button>
    </header>
  );
}
