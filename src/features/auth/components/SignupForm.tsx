import { useState, type FormEvent } from "react";
import { useAuth } from "../hooks/useAuth";
import PasswordInput from "./PasswordInput";

export default function SignupForm() {
  const { signup, isLoading, error } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await signup({ name, email, password });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="signup-name">Nom</label>
      <input
        id="signup-name"
        name="name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        autoComplete="name"
        required
      />

      <label htmlFor="signup-email">Adresse e-mail</label>
      <input
        id="signup-email"
        name="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="email"
        required
      />

      <label htmlFor="signup-password">Mot de passe</label>
      <PasswordInput
        id="signup-password"
        name="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        autoComplete="new-password"
        minLength={8}
        required
      />

      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Création..." : "Créer mon compte"}
      </button>
    </form>
  );
}
