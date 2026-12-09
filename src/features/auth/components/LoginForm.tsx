import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import PasswordInput from "./PasswordInput";

export default function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await login({ email, password });
      const state = location.state as {
        from?: { pathname?: string; search?: string; hash?: string };
      } | null;
      const requestedLocation = state?.from;
      const requestedPath = requestedLocation?.pathname;
      const destination =
        requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
          ? `${requestedPath}${requestedLocation?.search ?? ""}${requestedLocation?.hash ?? ""}`
          : "/discovery";
      navigate(destination, { replace: true });
    } catch {
      return;
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="login-email">Email</label>
        <input className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="login-email" name="email" type="email" placeholder="claire@email.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
      </div>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="login-password">Mot de passe</label>
        <PasswordInput className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="login-password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <button type="button" className="-mt-0.5 self-start rounded-lg border border-[#f3e7e9] bg-white px-3.5 py-2.25 text-[0.78rem] text-yamoh-primary">Mot de passe oublié ?</button>

      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
      <button className="min-h-10.5 self-start rounded-[10px] bg-yamoh-primary px-4.5 text-[0.78rem] font-bold text-white shadow-[0_8px_18px_rgba(237,23,65,.18)] transition-all hover:-translate-y-0.5 hover:bg-yamoh-primary-hover disabled:cursor-not-allowed disabled:opacity-65" type="submit" disabled={isLoading}>
        {isLoading ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}
