import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import PasswordInput from "./PasswordInput";
import "./LoginForm.css";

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
          : "/home";
      navigate(destination, { replace: true });
    } catch {
      return;
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="login-field">
        <label htmlFor="login-email">Adresse e-mail</label>
        <input
          id="login-email"
          name="email"
          type="email"
          placeholder="vous@exemple.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
      </div>
      <div className="login-field">
        <label htmlFor="login-password">Mot de passe</label>
        <PasswordInput
          id="login-password"
          name="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
          placeholder="Saisissez votre mot de passe"
          required
        />
      </div>

      {error && (
        <p className="login-form-error" role="alert">
          {error}
        </p>
      )}
      <button className="login-submit" type="submit" disabled={isLoading}>
        {isLoading ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}
