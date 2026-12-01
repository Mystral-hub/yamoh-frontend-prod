import { useState, type FormEvent } from "react";
import { useAuth } from "../hooks/useAuth";
import PasswordInput from "./PasswordInput";

export default function LoginForm() {
  const { login, isLoading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await login({ email, password });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="auth-field">
        <label htmlFor="login-email">Email</label>
        <input id="login-email" name="email" type="email" placeholder="claire@email.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
      </div>
      <div className="auth-field">
        <label htmlFor="login-password">Mot de passe</label>
        <PasswordInput id="login-password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <button type="button" className="forgot-link">Mot de passe oublié ?</button>

      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}
