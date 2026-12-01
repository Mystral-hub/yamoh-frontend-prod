import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { UserSex } from "../types/auth.types";
import { isAtLeast21, maximumDateOfBirth } from "../utils/age";
import PasswordInput from "./PasswordInput";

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
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-first-name">Prénom</label>
        <input className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-first-name" name="firstName" value={firstName} onChange={(event) => setFirstName(event.target.value)} autoComplete="given-name" required />
      </div>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-last-name">Nom</label>
        <input className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-last-name" name="lastName" value={lastName} onChange={(event) => setLastName(event.target.value)} autoComplete="family-name" required />
      </div>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-date-of-birth">Date de naissance</label>
        <input className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-date-of-birth" name="dateOfBirth" type="date" max={maximumDateOfBirth()} value={dateOfBirth} onChange={(event) => { event.currentTarget.setCustomValidity(""); setDateOfBirth(event.target.value); }} autoComplete="bday" required />
        <small className="text-[0.68rem] text-[#877b80]">Vous devez avoir au moins 21 ans.</small>
      </div>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-sex">Sexe</label>
        <select className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-sex" name="sex" value={sex} onChange={(event) => setSex(event.target.value === "MALE" ? "MALE" : "FEMALE")} required>
          <option value="FEMALE">Femme</option>
          <option value="MALE">Homme</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-email">Email</label>
        <input className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-email" name="email" type="email" placeholder="claire@email.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
      </div>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-password">Mot de passe</label>
        <PasswordInput className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={8} required />
        <small className="-mt-0.5 text-[0.68rem] text-[#877b80]">8 caractères minimum. Ne réutilisez pas un mot de passe.</small>
      </div>
      <div className="flex flex-col gap-1.75">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-confirmation">Confirmation du mot de passe</label>
        <PasswordInput
          className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-3.5 text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15"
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
      <label className="flex items-start gap-2 text-[0.68rem] text-[#4c4347]">
        <input className="mt-0.5 h-3.25 w-3.25 accent-[#87223f]" type="checkbox" required />
        <span>Je confirme avoir 21 ans ou plus</span>
      </label>
      <label className="flex items-start gap-2 text-[0.68rem] text-[#4c4347]">
        <input className="mt-0.5 h-3.25 w-3.25 accent-[#87223f]" type="checkbox" required />
        <span>J'accepte les conditions générales et la politique de confidentialité</span>
      </label>

      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
      <button className="min-h-10.5 self-start rounded-lg bg-[#87223f] px-4.5 text-[0.78rem] font-bold text-white transition-colors hover:bg-[#6e1b34] disabled:cursor-not-allowed disabled:opacity-65" type="submit" disabled={isLoading}>
        {isLoading ? "Création..." : "Créer mon compte"}
      </button>
    </form>
  );
}
