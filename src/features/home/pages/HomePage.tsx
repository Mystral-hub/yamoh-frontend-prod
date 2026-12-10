import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Compass,
  Heart,
  HeartHandshake,
  House,
  MapPin,
  MessageCircle,
  RefreshCw,
  Settings,
  ShieldCheck,
  Star,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import AppHeader from "../../../components/layout/AppHeader";
import {
  appFooterClassName,
  appPageClassName,
  outlineButtonClassName,
  primaryButtonClassName,
} from "../../../components/ui/tailwind";
import { ApiError } from "../../../services/api/apiClient";
import { discoveryService } from "../../discovery/services/discoveryService";
import { profileService } from "../../profile/services/profileService";
import type {
  MatchAction,
  ReceivedLike,
  SuggestedProfile,
} from "../../discovery/types/discovery.types";
import "./HomePage.css";

type HomeTab = "suggestions" | "likes";
type HomeFeedProfile = SuggestedProfile | ReceivedLike;
type ProfileAction = MatchAction | "REQUEST";
type CompletedProfileAction = "LIKED" | "REQUEST";

function isSuggestion(profile: HomeFeedProfile): profile is SuggestedProfile {
  return "interests" in profile;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.";
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 5 || hour >= 18) return "Bonsoir";
  if (hour >= 12) return "Bon après-midi";
  return "Bonjour";
}

function ProfilePortrait({
  profile,
  compact = false,
}: {
  profile: HomeFeedProfile;
  compact?: boolean;
}) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <div
      className={`home-profile-portrait${compact ? " is-compact" : ""}`}
      role="img"
      aria-label={`Portrait de ${profile.firstName}`}
    >
      {profile.photo?.url && !photoFailed ? (
        <img
          src={profile.photo.url}
          alt=""
          loading="lazy"
          onError={() => setPhotoFailed(true)}
        />
      ) : (
        <span aria-hidden="true">
          <UserRound size={compact ? 20 : 32} strokeWidth={1.5} />
          <strong>{profile.firstName.slice(0, 1).toLocaleUpperCase("fr-FR")}</strong>
        </span>
      )}
    </div>
  );
}

function SuggestionCard({
  profile,
  busy,
  receivedLike,
  liked,
  requestSent,
  onLike,
  onSkip,
  onRequest,
}: {
  profile: HomeFeedProfile;
  busy: boolean;
  receivedLike: boolean;
  liked: boolean;
  requestSent: boolean;
  onLike: () => void;
  onSkip: () => void;
  onRequest: () => void;
}) {
  const canLike = isSuggestion(profile);

  return (
    <article className="home-suggestion-card">
      <div className="home-suggestion-photo">
        <ProfilePortrait profile={profile} />
        {receivedLike && (
          <span className="home-liked-label">
            <Heart size={12} fill="currentColor" aria-hidden="true" />
            A aimé votre profil
          </span>
        )}
        <div className="home-card-profile-caption">
          <h3>
            {profile.firstName} <span>· {profile.age} ans</span>
          </h3>
          {profile.location?.city && (
            <p>
              <MapPin size={12} aria-hidden="true" />
              {profile.location.city}
            </p>
          )}
        </div>
      </div>

      <div className="home-suggestion-details">
        {profile.profession && (
          <p className="home-suggestion-profession">{profile.profession}</p>
        )}
        {canLike && profile.interests.length > 0 && (
          <div className="home-suggestion-interests">
            {profile.interests.slice(0, 3).map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        )}
        <div className="home-suggestion-actions">
          {canLike && (
            <button
              type="button"
              className="home-round-action"
              onClick={onSkip}
              disabled={busy}
              aria-label={`Passer ${profile.firstName}`}
              title="Passer"
            >
              <X size={17} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className={`home-round-action home-request-action${requestSent ? " is-completed" : ""}`}
            onClick={onRequest}
            disabled={busy || requestSent}
            aria-label={
              requestSent
                ? `Demande envoyée à ${profile.firstName}`
                : `Faire connaissance avec ${profile.firstName}`
            }
            title={
              requestSent
                ? "Demande envoyée"
                : busy
                  ? "Envoi…"
                  : "Faire connaissance"
            }
          >
            {requestSent ? (
              <Check size={17} aria-hidden="true" />
            ) : (
              <MessageCircle size={17} aria-hidden="true" />
            )}
          </button>
          {canLike && (
            <button
              type="button"
              className={`home-round-action home-like-action${liked ? " is-completed" : ""}`}
              onClick={onLike}
              disabled={busy || liked}
              aria-pressed={liked}
              aria-label={
                liked
                  ? `Vous aimez ${profile.firstName}`
                  : `Aimer ${profile.firstName}`
              }
              title={liked ? "Profil aimé" : "Aimer"}
            >
              <Heart size={17} fill={liked ? "currentColor" : "none"} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function DailyPickCard({
  profile,
  busy,
  liked,
  onLike,
}: {
  profile: SuggestedProfile;
  busy: boolean;
  liked: boolean;
  onLike: () => void;
}) {
  return (
    <article className="home-daily-card">
      <ProfilePortrait profile={profile} compact />
      <div className="home-daily-details">
        <h3>
          {profile.firstName}, {profile.age}
        </h3>
        <p>
          <MapPin size={12} aria-hidden="true" />
          {profile.location?.city || "Lieu non renseigné"}
        </p>
        {profile.interests.length > 0 && (
          <span>{profile.interests.slice(0, 2).join(" · ")}</span>
        )}
      </div>
      <button
        type="button"
        className={`home-daily-like${liked ? " is-completed" : ""}`}
        onClick={onLike}
        disabled={busy || liked}
        aria-pressed={liked}
        aria-label={
          liked
            ? `Vous aimez ${profile.firstName}`
            : `Aimer ${profile.firstName}`
        }
        title={liked ? "Profil aimé" : "Aimer"}
      >
        <Heart size={16} fill={liked ? "currentColor" : "none"} aria-hidden="true" />
      </button>
    </article>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<HomeTab>("suggestions");
  const [suggestions, setSuggestions] = useState<SuggestedProfile[]>([]);
  const [dailyPicks, setDailyPicks] = useState<SuggestedProfile[]>([]);
  const [receivedLikes, setReceivedLikes] = useState<ReceivedLike[]>([]);
  const [completedActions, setCompletedActions] = useState<
    Record<string, Partial<Record<CompletedProfileAction, true>>>
  >({});
  const [suggestionsLoading, setSuggestionsLoading] = useState(true);
  const [dailyPicksLoading, setDailyPicksLoading] = useState(true);
  const [likesLoading, setLikesLoading] = useState(true);
  const [suggestionsError, setSuggestionsError] = useState<string | null>(null);
  const [dailyPicksError, setDailyPicksError] = useState<string | null>(null);
  const [likesError, setLikesError] = useState<string | null>(null);
  const [userFirstName, setUserFirstName] = useState("");
  const [profileNameError, setProfileNameError] = useState<string | null>(null);
  const [likesReload, setLikesReload] = useState(0);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const actedUserIds = useRef(new Set<string>());

  useEffect(() => {
    let active = true;
    profileService
      .getMe()
      .then(({ firstName }) => {
        if (active) setUserFirstName(firstName.trim());
      })
      .catch((error: unknown) => {
        if (active) setProfileNameError(getErrorMessage(error));
      });

    return () => {
      active = false;
    };
  }, []);

  const loadDailyPicks = useCallback(async (excludedUserIds: string[] = []) => {
    setDailyPicksLoading(true);
    setDailyPicksError(null);
    try {
      const response = await discoveryService.discover(2, 3);
      const excluded = new Set([
        ...excludedUserIds,
        ...actedUserIds.current,
      ]);
      setDailyPicks(
        response.data.filter((profile) => !excluded.has(profile.userId)),
      );
    } catch (error) {
      setDailyPicksError(getErrorMessage(error));
    } finally {
      setDailyPicksLoading(false);
    }
  }, []);

  const loadSuggestions = useCallback(async () => {
    setSuggestionsLoading(true);
    setSuggestionsError(null);
    try {
      const response = await discoveryService.discover(1, 3);
      setSuggestions(response.data);
      void loadDailyPicks(response.data.map((profile) => profile.userId));
    } catch (error) {
      setSuggestionsError(getErrorMessage(error));
    } finally {
      setSuggestionsLoading(false);
    }
  }, [loadDailyPicks]);

  useEffect(() => {
    void loadSuggestions();
  }, [loadDailyPicks, loadSuggestions]);

  useEffect(() => {
    let active = true;
    setLikesLoading(true);
    setLikesError(null);
    discoveryService
      .receivedLikes()
      .then(({ data }) => {
        if (active) setReceivedLikes(data);
      })
      .catch((error: unknown) => {
        if (active) setLikesError(getErrorMessage(error));
      })
      .finally(() => {
        if (active) setLikesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [likesReload]);

  function removeProfile(userId: string) {
    setSuggestions((current) =>
      current.filter((profile) => profile.userId !== userId),
    );
    setDailyPicks((current) =>
      current.filter((profile) => profile.userId !== userId),
    );
    setReceivedLikes((current) =>
      current.filter((profile) => profile.userId !== userId),
    );
  }

  function markProfileAction(
    userId: string,
    action: CompletedProfileAction,
  ) {
    setCompletedActions((current) => ({
      ...current,
      [userId]: { ...current[userId], [action]: true },
    }));
  }

  async function handleProfileAction(
    profile: HomeFeedProfile,
    action: ProfileAction,
  ) {
    setBusyUserId(profile.userId);
    setActionError(null);
    setNotice(null);
    try {
      if (action === "REQUEST") {
        await discoveryService.sendConnectionRequest(profile.userId);
        setNotice(`Votre demande a été envoyée à ${profile.firstName}.`);
      } else {
        await discoveryService.setAction(profile.userId, action);
        setNotice(
          action === "LIKED"
            ? `Vous avez aimé le profil de ${profile.firstName}.`
            : `Le profil de ${profile.firstName} a été passé.`,
        );
      }
      actedUserIds.current.add(profile.userId);
      if (action === "SKIPPED") {
        removeProfile(profile.userId);
      } else {
        markProfileAction(profile.userId, action);
      }
    } catch (error) {
      setActionError(getErrorMessage(error));
    } finally {
      setBusyUserId(null);
    }
  }

  const feed =
    activeTab === "suggestions" ? suggestions : receivedLikes;
  const feedLoading =
    activeTab === "suggestions" ? suggestionsLoading : likesLoading;
  const feedError =
    activeTab === "suggestions" ? suggestionsError : likesError;

  return (
    <main className={`${appPageClassName} home-page`}>
      <AppHeader />

      <div className="home-page-content">
        <div className="home-dashboard-layout">
          <aside className="home-sidebar home-sidebar-left">
            <section className="home-menu-card">
              <p className="home-side-kicker">Menu principal</p>
              <nav className="home-menu-links" aria-label="Menu de votre espace">
                <Link className="home-menu-link is-active" to="/home">
                  <House size={17} aria-hidden="true" />
                  Accueil
                </Link>
                <Link className="home-menu-link" to="/discovery">
                  <Compass size={17} aria-hidden="true" />
                  Découvrir
                </Link>
                <button
                  type="button"
                  className={`home-menu-link${activeTab === "likes" ? " is-active" : ""}`}
                  onClick={() => setActiveTab("likes")}
                >
                  <Heart size={17} aria-hidden="true" />
                  Likes reçus
                  {receivedLikes.length > 0 && (
                    <span className="home-menu-count">{receivedLikes.length}</span>
                  )}
                </button>
                <Link className="home-menu-link" to="/connections">
                  <UsersRound size={17} aria-hidden="true" />
                  Connexions
                </Link>
                <Link className="home-menu-link" to="/messages">
                  <MessageCircle size={17} aria-hidden="true" />
                  Messages
                </Link>
                <Link className="home-menu-link" to="/profile">
                  <UserRound size={17} aria-hidden="true" />
                  Mon profil
                </Link>
                <Link className="home-menu-link" to="/settings">
                  <Settings size={17} aria-hidden="true" />
                  Paramètres
                </Link>
              </nav>
            </section>

            <section className="home-sidebar-prompt">
              <span className="home-sidebar-prompt-icon">
                <Star size={21} fill="currentColor" aria-hidden="true" />
              </span>
              <h2>Faites rayonner votre profil</h2>
              <p>Quelques mots de plus peuvent aider à créer le premier lien.</p>
              <Link to="/profile">
                Compléter mon profil <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </section>
          </aside>

          <div className="home-main-column">
            <section className="home-greeting" aria-labelledby="home-title">
              <div>
                {profileNameError && (
                  <p className="home-greeting-error" role="alert">
                    {profileNameError}
                  </p>
                )}
                <h1 id="home-title">
                  {getGreeting()}
                  {userFirstName ? ` ${userFirstName}` : ""},{" "}
                  <span>prêt·e pour une belle rencontre&nbsp;?</span>
                </h1>
                <p>
                  Découvrez des personnes qui partagent vos envies, à votre
                  rythme.
                </p>
              </div>
              <div className="home-greeting-mark" aria-hidden="true">
                <HeartHandshake size={26} />
              </div>
            </section>

            <section className="home-feed" aria-labelledby="home-feed-title">
              <div className="home-section-heading">
                <div>
                  <p className="home-section-kicker">
                    {activeTab === "suggestions" ? "Suggestions pour vous" : "Votre communauté"}
                  </p>
                  <h2 id="home-feed-title">
                    {activeTab === "suggestions"
                      ? "Découvrez des personnes"
                      : "Qui a aimé votre profil"}
                  </h2>
                </div>
                {activeTab === "suggestions" && (
                  <Link to="/discovery" className="home-view-all">
                    Tout voir <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="home-tabs" role="tablist" aria-label="Profils du fil">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "suggestions"}
                  className={`home-tab${activeTab === "suggestions" ? " is-active" : ""}`}
                  onClick={() => {
                    setActiveTab("suggestions");
                    setActionError(null);
                    setNotice(null);
                  }}
                >
                  <Compass size={15} aria-hidden="true" />
                  Découvrir
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "likes"}
                  className={`home-tab${activeTab === "likes" ? " is-active" : ""}`}
                  onClick={() => {
                    setActiveTab("likes");
                    setActionError(null);
                    setNotice(null);
                  }}
                >
                  <Heart size={15} aria-hidden="true" />
                  Likes reçus
                </button>
              </div>

              {notice && (
                <p className="home-feedback is-success" role="status">
                  <Check size={15} aria-hidden="true" />
                  {notice}
                </p>
              )}
              {actionError && (
                <p className="home-feedback is-error" role="alert">
                  {actionError}
                </p>
              )}

              {feedError ? (
                <div className="home-feed-state" role="alert">
                  <p>{feedError}</p>
                  <button
                    type="button"
                    className={outlineButtonClassName}
                    onClick={() => {
                      if (activeTab === "suggestions") {
                        void loadSuggestions();
                      } else {
                        setLikesReload((current) => current + 1);
                      }
                    }}
                  >
                    <RefreshCw size={14} aria-hidden="true" />
                    Réessayer
                  </button>
                </div>
              ) : feedLoading ? (
                <div className="home-loading-card" role="status">
                  <span className="home-loading-orb" />
                  Chargement des profils…
                </div>
              ) : feed.length === 0 ? (
                <div className="home-feed-state">
                  <span className="home-feed-state-icon">
                    <Heart size={21} aria-hidden="true" />
                  </span>
                  <h3>
                    {activeTab === "suggestions"
                      ? "Vos prochaines suggestions arrivent bientôt"
                      : "Aucun like reçu pour le moment"}
                  </h3>
                  <p>
                    {activeTab === "suggestions"
                      ? "Revenez bientôt pour découvrir de nouveaux profils."
                      : "Lorsqu’une personne aimera votre profil, vous la retrouverez ici."}
                  </p>
                  {activeTab === "suggestions" && (
                    <Link to="/discovery" className={outlineButtonClassName}>
                      Découvrir tous les profils
                    </Link>
                  )}
                </div>
              ) : (
                <div
                  className={`home-suggestion-grid${feed.length === 1 ? " is-single" : ""}`}
                >
                  {feed.map((profile) => (
                    <SuggestionCard
                      key={profile.userId}
                      profile={profile}
                      busy={busyUserId === profile.userId}
                      receivedLike={activeTab === "likes"}
                      liked={completedActions[profile.userId]?.LIKED === true}
                      requestSent={
                        completedActions[profile.userId]?.REQUEST === true
                      }
                      onLike={() =>
                        void handleProfileAction(profile, "LIKED")
                      }
                      onSkip={() =>
                        void handleProfileAction(profile, "SKIPPED")
                      }
                      onRequest={() =>
                        void handleProfileAction(profile, "REQUEST")
                      }
                    />
                  ))}
                </div>
              )}
            </section>

            {activeTab === "suggestions" && (
              <>
                <section
                  className="home-daily-section"
                  aria-labelledby="home-daily-title"
                >
                  <div className="home-section-heading">
                    <div>
                      <p className="home-section-kicker">À découvrir ensuite</p>
                      <h2 id="home-daily-title">Votre sélection du jour</h2>
                    </div>
                    <Link to="/discovery" className="home-view-all">
                      Voir plus <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                  {dailyPicksError ? (
                    <div className="home-daily-state" role="alert">
                      <p>{dailyPicksError}</p>
                      <button
                        type="button"
                        onClick={() =>
                          void loadDailyPicks(
                            suggestions.map((profile) => profile.userId),
                          )
                        }
                      >
                        <RefreshCw size={13} aria-hidden="true" />
                        Réessayer
                      </button>
                    </div>
                  ) : dailyPicksLoading ? (
                    <div className="home-daily-state" role="status">
                      Recherche d’autres profils…
                    </div>
                  ) : dailyPicks.length === 0 ? (
                    <div className="home-daily-state">
                      Votre sélection s’enrichira dès que de nouveaux profils
                      seront disponibles.
                    </div>
                  ) : (
                    <div className="home-daily-grid">
                      {dailyPicks.map((profile) => (
                        <DailyPickCard
                          key={profile.userId}
                          profile={profile}
                          busy={busyUserId === profile.userId}
                          liked={completedActions[profile.userId]?.LIKED === true}
                          onLike={() =>
                            void handleProfileAction(profile, "LIKED")
                          }
                        />
                      ))}
                    </div>
                  )}
                </section>

                <section className="home-profile-banner">
                  <span className="home-profile-banner-icon">
                    <Heart size={20} fill="currentColor" aria-hidden="true" />
                  </span>
                  <div>
                    <h2>Votre histoire mérite d’être racontée</h2>
                    <p>
                      Complétez votre profil pour aider les autres à mieux vous
                      connaître.
                    </p>
                  </div>
                  <Link to="/profile" className={primaryButtonClassName}>
                    Compléter mon profil
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </section>
              </>
            )}
          </div>

          <aside className="home-sidebar home-sidebar-right">
            <section className="home-side-card home-profile-card">
              <div className="home-side-card-heading">
                <h2>Votre profil</h2>
                <UserRound size={17} aria-hidden="true" />
              </div>
              <p>
                Ajoutez quelques détails pour que votre profil vous ressemble.
              </p>
              <Link
                to="/profile"
                className={`${primaryButtonClassName} home-profile-link`}
              >
                Voir mon profil <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </section>

            <section className="home-side-card home-likes-card" id="likes">
              <div className="home-side-card-heading">
                <h2>Qui vous a aimé·e</h2>
                {!likesLoading && !likesError && (
                  <span className="home-side-count">{receivedLikes.length}</span>
                )}
              </div>
              {likesError ? (
                <p className="home-side-error" role="alert">
                  {likesError}
                </p>
              ) : likesLoading ? (
                <p className="home-side-muted" role="status">
                  Chargement…
                </p>
              ) : receivedLikes.length > 0 ? (
                <div className="home-likes-avatars">
                  {receivedLikes.slice(0, 4).map((profile) => (
                    <ProfilePortrait
                      key={profile.userId}
                      profile={profile}
                      compact
                    />
                  ))}
                  {receivedLikes.length > 4 && (
                    <span className="home-likes-more">
                      +{receivedLikes.length - 4}
                    </span>
                  )}
                </div>
              ) : (
                <p className="home-side-muted">
                  Vos prochains coups de cœur apparaîtront ici.
                </p>
              )}
              <button
                type="button"
                className="home-side-link"
                onClick={() => setActiveTab("likes")}
              >
                Voir les likes
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </section>

            <section className="home-side-card home-connections-card">
              <div className="home-side-card-heading">
                <h2>Vos connexions</h2>
                <UsersRound size={17} aria-hidden="true" />
              </div>
              <p>
                Retrouvez ici les personnes avec qui l’envie de discuter est
                partagée.
              </p>
              <Link to="/connections" className="home-side-link">
                Voir mes connexions
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </section>

            <section className="home-safety-card">
              <span className="home-safety-icon">
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
              <div>
                <h2>Votre sécurité compte</h2>
                <p>Quelques conseils pour faire connaissance sereinement.</p>
                <Link to="/security">
                  En savoir plus <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </div>

      <footer className={appFooterClassName}>
        YAMOH · Des rencontres qui ont du sens. 21 ans et plus.
      </footer>
    </main>
  );
}
