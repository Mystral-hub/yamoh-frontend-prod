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
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-[7px]">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-email">Email</label>
        <input className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-[14px] text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-email" name="email" type="email" placeholder="claire@email.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
      </div>
      <div className="flex flex-col gap-[7px]">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-password">Mot de passe</label>
        <PasswordInput className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-[14px] text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15" id="signup-password" name="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={8} required />
        <small className="-mt-0.5 text-[0.68rem] text-[#877b80]">8 caractères minimum. Ne réutilisez pas un mot de passe.</small>
      </div>
      <div className="flex flex-col gap-[7px]">
        <label className="text-[0.78rem] font-bold text-[#2d2529]" htmlFor="signup-confirmation">Confirmation du mot de passe</label>
        <PasswordInput
          className="h-12 w-full rounded-lg border border-[#dfd8dc] bg-white px-[14px] text-[#2d2529] focus:border-[#9e3154] focus:outline-none focus:ring-2 focus:ring-[#9e3154]/15"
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
        <input className="mt-0.5 h-[13px] w-[13px] accent-[#87223f]" type="checkbox" required />
        <span>Je confirme avoir 21 ans ou plus</span>
      </label>
      <label className="flex items-start gap-2 text-[0.68rem] text-[#4c4347]">
        <input className="mt-0.5 h-[13px] w-[13px] accent-[#87223f]" type="checkbox" required />
        <span>J'accepte les conditions générales et la politique de confidentialité</span>
      </label>

      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
      <button className="min-h-[42px] self-start rounded-lg bg-[#87223f] px-[18px] text-[0.78rem] font-bold text-white transition-colors hover:bg-[#6e1b34] disabled:cursor-not-allowed disabled:opacity-65" type="submit" disabled={isLoading}>
        {isLoading ? "Création..." : "Créer mon compte"}
      </button>
    </form>
  );
}
