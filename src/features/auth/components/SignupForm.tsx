import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { UserSex } from "../types/auth.types";
import { isAtLeast21, maximumDateOfBirth } from "../utils/age";
import PasswordInput from "./PasswordInput";
import "./SignupForm.css";

export default function SignupForm() {
  const navigate = useNavigate();
  const { signup, isLoading, error } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [sex, setSex] = useState<UserSex>("FEMALE");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const dateOfBirthInput = event.currentTarget.elements.namedItem(
      "dateOfBirth",
    ) as HTMLInputElement;

    if (!isAtLeast21(dateOfBirth)) {
      dateOfBirthInput.setCustomValidity(
        "Vous devez avoir au moins 21 ans pour créer un compte.",
      );
      dateOfBirthInput.reportValidity();
      return;
    }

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

    try {
      await signup({ email, password, firstName, lastName, dateOfBirth, sex });
      navigate("/onboarding/preferences", { replace: true });
    } catch {
      return;
    }
  }

  return (
    <form className="signup-form" onSubmit={handleSubmit}>
      <div className="signup-form-row">
        <div className="signup-field">
          <label htmlFor="signup-first-name">Prénom</label>
          <input
            id="signup-first-name"
            name="firstName"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            autoComplete="given-name"
            placeholder="Votre prénom"
            required
          />
        </div>
        <div className="signup-field">
          <label htmlFor="signup-last-name">Nom</label>
          <input
            id="signup-last-name"
            name="lastName"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            autoComplete="family-name"
            placeholder="Votre nom"
            required
          />
        </div>
      </div>

      <div className="signup-form-row">
        <div className="signup-field">
          <label htmlFor="signup-date-of-birth">Date de naissance</label>
          <input
            id="signup-date-of-birth"
            name="dateOfBirth"
            type="date"
            max={maximumDateOfBirth()}
            value={dateOfBirth}
            onChange={(event) => {
              event.currentTarget.setCustomValidity("");
              setDateOfBirth(event.target.value);
            }}
            autoComplete="bday"
            required
          />
          <small>21 ans minimum</small>
        </div>
        <div className="signup-field">
          <label htmlFor="signup-sex">Sexe</label>
          <select
            id="signup-sex"
            name="sex"
            value={sex}
            onChange={(event) =>
              setSex(event.target.value === "MALE" ? "MALE" : "FEMALE")
            }
            required
          >
            <option value="FEMALE">Femme</option>
            <option value="MALE">Homme</option>
          </select>
        </div>
      </div>

      <div className="signup-field">
        <label htmlFor="signup-email">Adresse e-mail</label>
        <input
          id="signup-email"
          name="email"
          type="email"
          placeholder="vous@exemple.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
      </div>

      <div className="signup-field">
        <label htmlFor="signup-password">Mot de passe</label>
        <PasswordInput
          id="signup-password"
          name="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            const confirmationInput = event.currentTarget.form?.elements.namedItem(
              "confirmation",
            );
            if (confirmationInput instanceof HTMLInputElement) {
              confirmationInput.setCustomValidity("");
            }
          }}
          autoComplete="new-password"
          minLength={8}
          placeholder="8 caractères minimum"
          required
        />
      </div>

      <div className="signup-field">
        <label htmlFor="signup-confirmation">Confirmer le mot de passe</label>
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
          placeholder="Saisissez-le à nouveau"
          required
        />
      </div>

      <div className="signup-consents">
        <label>
          <input type="checkbox" required />
          <span>Je confirme avoir 21 ans ou plus.</span>
        </label>
        <label>
          <input type="checkbox" required />
          <span>
            J’accepte les conditions générales et la politique de
            confidentialité.
          </span>
        </label>
      </div>

      {error && (
        <p className="signup-form-error" role="alert">
          {error}
        </p>
      )}
      <button className="signup-submit" type="submit" disabled={isLoading}>
        {isLoading ? "Création du compte…" : "Créer mon compte"}
      </button>
    </form>
  );
}
