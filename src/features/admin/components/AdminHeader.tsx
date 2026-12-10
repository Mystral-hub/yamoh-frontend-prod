import { Link } from "react-router-dom";
import BrandLogo from "../../../components/brand/BrandLogo";
import {
  adminHeaderClassName,
  outlineButtonClassName,
} from "../../../components/ui/tailwind";

export default function AdminHeader() {
  return (
    <header className={adminHeaderClassName}>
      <Link to="/admin" className="inline-flex items-center" aria-label="YAMOH — administration">
        <BrandLogo size={48} />
      </Link>
      <span className="-ml-95 justify-self-start text-[0.58rem] font-bold tracking-[0.04em] text-[#746b71] max-[835px]:hidden">ESPACE ADMINISTRATION</span>
      <button type="button" className={`${outlineButtonClassName} justify-self-end`}>Aide</button>
    </header>
  );
}
