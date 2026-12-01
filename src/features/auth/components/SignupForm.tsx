import { useState, type FormEvent } from "react";
import { useAuth } from "../hooks/useAuth";
import PasswordInput from "./PasswordInput";

export default function SignupForm() {
  const { signup, isLoading, error } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== confirmation) {
      const confirmationInput = event.currentTarget.elements.namedItem(
        "confirmation",
      ) as HTMLInputElement;
      confirmationInput.setCustomValidity(
        "Les deux mots de passe doivent être identiques.",
      );
      confirmationInput.reportValidity();
      return;
    }

    await signup({ email, password });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="auth-field">
        <label htmlFor="signup-email">Email</label>
        <input id="signup-email" name="email" type="email" placeholder="claire@email.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
      </div>
      <div className="auth-field">
        <label htmlFor="signup-password">Mot de passe</label>
        <PasswordInput id="signup-password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={8} required />
        <small>8 caractères minimum. Ne réutilisez pas un mot de passe.</small>
      </div>
      <div className="auth-field">
        <label htmlFor="signup-confirmation">Confirmation du mot de passe</label>
        <PasswordInput
          id="signup-confirmation"
          name="confirmation"
          value={confirmation}
          onChange={(event) => {
            event.currentTarget.setCustomValidity("");
            setConfirmation(event.target.value);
          }}
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>
      <label className="auth-check"><input type="checkbox" required /><span>Je confirme avoir 21 ans ou plus</span></label>
      <label className="auth-check"><input type="checkbox" required /><span>J'accepte les conditions générales et la politique de confidentialité</span></label>

      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Création..." : "Créer mon compte"}
      </button>
    </form>
  );
}
