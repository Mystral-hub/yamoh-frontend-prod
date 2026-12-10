import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, UserRound } from "lucide-react";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appContentClassName,
  appFooterClassName,
  appPageClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";
import type { UserSex } from "../../auth/types/auth.types";
import { profileService } from "../services/profileService";
import type { OwnProfile } from "../types/profile.types";

export default function ProfilePage() {
  const { id } = useParams();
  const ownProfile = !id;
  const [profile, setProfile] = useState<OwnProfile | null>(null);
  const [isLoading, setIsLoading] = useState(ownProfile);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!ownProfile) return;

    let active = true;
    setIsLoading(true);
    setLoadError(null);
    profileService
      .getMe()
      .then((result) => {
        if (active) setProfile(result);
      })
      .catch((error: unknown) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Impossible de charger votre profil.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [ownProfile]);

  const name = ownProfile
    ? profile
      ? `${profile.firstName} ${profile.lastName}`
      : "Mon profil"
    : id === "jean-paul"
      ? "Jean-Paul"
      : id === "nadia"
        ? "Nadia"
        : "Amina";
  const age = ownProfile
    ? profile?.age
    : name === "Jean-Paul"
      ? 29
      : name === "Nadia"
        ? 26
        : 27;
  const city = ownProfile
    ? profile?.location?.city ?? "Ville non renseignée"
    : "Douala";

  async function handleProfileUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile) return;

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName")).trim();
    const lastName = String(formData.get("lastName")).trim();
    const sexValue = String(formData.get("sex"));
    if (!firstName || !lastName || (sexValue !== "FEMALE" && sexValue !== "MALE")) {
      setSaveError("Vérifiez les informations de votre profil.");
      return;
    }
    const sex: UserSex = sexValue;

    const update = {
      firstName,
      lastName,
      sex,
      bio: String(formData.get("bio")).trim(),
    };

    setIsSaving(true);
    setSaveError(null);
    try {
      await profileService.updateMe(update);
      setProfile(await profileService.getMe());
      setIsEditing(false);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Impossible d’enregistrer les modifications.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className={`${appPageClassName} max-[601px]:pb-18.5`}>
      <AppHeader />
      <div className={`${appContentClassName} max-w-280`}>
        {!ownProfile && <Link to="/discovery" className={`${outlineButtonClassName} mb-5.5 text-[0.72rem]`}>← Retour aux découvertes</Link>}
        {ownProfile && <h1 className="mb-1 text-[2rem] leading-[1.2] tracking-[-0.035em] text-yamoh-ink max-[601px]:text-[1.7rem]">Mon profil</h1>}
        {ownProfile && <p className="mb-5.5 text-[0.82rem] text-[#746b71]">Voici ce que les autres membres découvrent de vous.</p>}

        {ownProfile && isLoading && (
          <p className="rounded-xl border border-[#eee3e7] bg-white p-5 text-[#746b71]" role="status">Chargement de votre profil…</p>
        )}
        {ownProfile && !isLoading && loadError && (
          <section className="rounded-xl border border-[#eee3e7] bg-white p-5" role="alert">
            <p className="text-[#87223f]">{loadError}</p>
            <Link className={primaryButtonClassName} to="/login">Se connecter</Link>
          </section>
        )}

        {(!ownProfile || (!isLoading && !loadError && profile)) && (
          <section className="grid grid-cols-[360px_minmax(0,1fr)] gap-10 max-[835px]:grid-cols-[280px_minmax(0,1fr)] max-[601px]:grid-cols-1">
            <div>
              <div
                className="flex h-90 w-full flex-col items-center justify-center gap-2 rounded-xl bg-[#fff1c8] text-yamoh-primary max-[601px]:h-[280px]"
                role="img"
                aria-label={`Photo non disponible pour ${name}`}
              >
                <UserRound size={76} strokeWidth={1.2} aria-hidden="true" />
                <span className="font-serif text-[1.7rem] font-semibold">
                  {name.slice(0, 1).toLocaleUpperCase("fr-FR")}
                </span>
              </div>
              {ownProfile ? (
                <p className="my-2.5 text-[0.68rem] text-[#746b71]">Photo principale · 1 / 3</p>
              ) : <span className="my-2.5 inline-flex items-center gap-1 text-[0.68rem] text-[#347e5d]"><Check size={14} /> Profil vérifié</span>}
            </div>

            <div>
              <h2 className="mb-3 text-[1.75rem] text-yamoh-ink">{name} · {age} ans · {city}</h2>
              {ownProfile && profile?.bio && (
                <p className="mb-4.5 text-[0.78rem] text-[#746b71]">{profile.bio}</p>
              )}
              {!ownProfile && (
                <>
                  <div className="mb-4.5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#fff8e8] px-2.5 py-1.5 text-[0.68rem] font-bold text-[#51484e]">Voyages</span>
                    <span className="rounded-full bg-[#fff8e8] px-2.5 py-1.5 text-[0.68rem] font-bold text-[#51484e]">Musique</span>
                    <span className="rounded-full bg-[#fff8e8] px-2.5 py-1.5 text-[0.68rem] font-bold text-[#51484e]">Lecture</span>
                  </div>
                  <h3 className="mb-1.25 mt-4 text-[0.9rem] text-[#342c31]">À propos</h3>
                  <p className="mb-2 text-[0.78rem] text-[#746b71]">J'aime découvrir de nouvelles cultures, les longues discussions et partager de bons moments.</p>
                  <h3 className="mb-1.25 mt-4 text-[0.9rem] text-[#342c31]">Ma personnalité</h3>
                  <p className="mb-2 text-[0.78rem] text-[#746b71]">Un dimanche idéal : un brunch, une balade et de la musique.</p>
                  <h3 className="mb-1.25 mt-4 text-[0.9rem] text-[#342c31]">Ce que je recherche</h3>
                  <p className="mb-2 text-[0.78rem] text-[#746b71]">Une personne sincère, curieuse et respectueuse.</p>
                </>
              )}

              {ownProfile && profile && (
                isEditing ? (
                  <form className="mt-4 flex max-w-130 flex-col gap-3" onSubmit={handleProfileUpdate}>
                    <label className="flex flex-col gap-1 text-[0.72rem] font-bold text-[#3d3439]">Prénom
                      <input className="h-11 rounded-lg border border-[#e1dadd] bg-white px-3 text-[#342c31] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" name="firstName" defaultValue={profile.firstName} maxLength={80} required />
                    </label>
                    <label className="flex flex-col gap-1 text-[0.72rem] font-bold text-[#3d3439]">Nom
                      <input className="h-11 rounded-lg border border-[#e1dadd] bg-white px-3 text-[#342c31] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" name="lastName" defaultValue={profile.lastName} maxLength={80} required />
                    </label>
                    <label className="flex flex-col gap-1 text-[0.72rem] font-bold text-[#3d3439]" htmlFor="profile-sex">Sexe</label>
                    <select className="h-11 rounded-lg border border-[#e1dadd] bg-white px-3 text-[#342c31] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" id="profile-sex" name="sex" defaultValue={profile.sex} required>
                      <option value="FEMALE">Femme</option>
                      <option value="MALE">Homme</option>
                    </select>
                    <label className="flex flex-col gap-1 text-[0.72rem] font-bold text-[#3d3439]">À propos de moi
                      <textarea className="min-h-30 rounded-lg border border-[#e1dadd] bg-white px-3 py-2 text-[#342c31] focus:border-yamoh-primary focus:outline-none focus:ring-2 focus:ring-yamoh-primary/10" name="bio" defaultValue={profile.bio ?? ""} maxLength={500} />
                    </label>
                    {saveError && <p className="text-sm text-red-700" role="alert">{saveError}</p>}
                    <div className="flex gap-2">
                      <button className={primaryButtonClassName} type="submit" disabled={isSaving}>{isSaving ? "Enregistrement…" : "Enregistrer"}</button>
                      <button className={outlineButtonClassName} type="button" onClick={() => { setIsEditing(false); setSaveError(null); }}>Annuler</button>
                    </div>
                  </form>
                ) : (
                  <div className="mt-4.5 flex flex-col items-start gap-2.5">
                    <button type="button" className={`${primaryButtonClassName} text-[0.72rem]`} onClick={() => setIsEditing(true)}>Modifier mon profil</button>
                    <button type="button" className={`${outlineButtonClassName} text-[0.72rem]`}>Modifier mes photos</button>
                    <Link to="/onboarding/preferences" className={`${outlineButtonClassName} text-[0.72rem]`}>Gérer mes préférences</Link>
                  </div>
                )
              )}
              {!ownProfile && (
                <div className="mt-4.5 flex flex-col items-start gap-2.5">
                  <Link to="/messages" className={`${primaryButtonClassName} text-[0.72rem]`}>Envoyer un message</Link>
                  <div className="w-full rounded-lg bg-[#f9f1f3] p-3"><p className="mb-0 text-[0.78rem] text-[#746b71]"><strong>Connexion acceptée.</strong> Vous pouvez échanger des messages.</p></div>
                  <div className="flex gap-2"><button type="button" className={`${outlineButtonClassName} text-[0.72rem]`}>Signaler</button><button type="button" className={`${outlineButtonClassName} text-[0.72rem]`}>Bloquer</button></div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
      <footer className={appFooterClassName}>YAMOH · Des rencontres qui ont du sens. 21 ans et plus.</footer>
    </main>
  );
}
