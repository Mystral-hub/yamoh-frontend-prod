import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Compass,
  Heart,
  MapPin,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Sparkles,
  UserRound,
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
import { discoveryService } from "../services/discoveryService";
import type {
  MatchAction,
  RelationshipIntent,
  SuggestedProfile,
} from "../types/discovery.types";
import "./DiscoveryPage.css";

const PAGE_SIZE = 9;

const intentLabels: Record<RelationshipIntent, string> = {
  SERIOUS_RELATIONSHIP: "Relation sérieuse",
  LONG_TERM: "Relation durable",
  MARRIAGE: "Mariage",
  CASUAL_DATING: "Rencontre",
  FRIENDSHIP: "Amitié",
};

function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  return "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.";
}

function ProfileCard({
  profile,
  busy,
  onLike,
  onSkip,
  onRequest,
}: {
  profile: SuggestedProfile;
  busy: boolean;
  onLike: () => void;
  onSkip: () => void;
  onRequest: () => void;
}) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <article className="discovery-profile-card">
      <div className="discovery-profile-photo">
        {profile.photo?.url && !photoFailed ? (
          <img
            src={profile.photo.url}
            alt={`Portrait de ${profile.firstName}`}
            loading="lazy"
            onError={() => setPhotoFailed(true)}
          />
        ) : (
          <div
            className="discovery-photo-placeholder"
            role="img"
            aria-label={`Photo non disponible pour ${profile.firstName}`}
          >
            <UserRound size={36} strokeWidth={1.5} aria-hidden="true" />
            <span>{profile.firstName.slice(0, 1).toLocaleUpperCase("fr-FR")}</span>
          </div>
        )}
        {profile.relationshipIntent && (
          <span className="discovery-intent-badge">
            {intentLabels[profile.relationshipIntent]}
          </span>
        )}
      </div>

      <div className="discovery-profile-details">
        <div className="discovery-profile-heading">
          <h3>
            {profile.firstName}
            <span> · {profile.age} ans</span>
          </h3>
          <p>
            <MapPin size={14} aria-hidden="true" />
            {profile.location?.city || "Lieu non renseigné"}
          </p>
        </div>

        {profile.profession && (
          <p className="discovery-profile-profession">{profile.profession}</p>
        )}
        {profile.interests.length > 0 && (
          <div className="discovery-interests" aria-label="Centres d’intérêt">
            {profile.interests.slice(0, 3).map((interest) => (
              <span key={interest}>{interest}</span>
            ))}
          </div>
        )}

        <div className="discovery-profile-actions">
          <button
            type="button"
            className="discovery-icon-button"
            onClick={onSkip}
            disabled={busy}
            aria-label={`Passer le profil de ${profile.firstName}`}
            title="Passer"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="discovery-icon-button discovery-like-button"
            onClick={onLike}
            disabled={busy}
            aria-label={`Aimer le profil de ${profile.firstName}`}
            title="Aimer"
          >
            <Heart size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`${primaryButtonClassName} discovery-request-button`}
            onClick={onRequest}
            disabled={busy}
          >
            {busy ? "Envoi…" : "Faire connaissance"}
            {!busy && <ArrowRight size={15} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function DiscoveryPage() {
  const [profiles, setProfiles] = useState<SuggestedProfile[]>([]);
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState<number | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const requestSequence = useRef(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => setSearchQuery(search.trim()), 300);
    return () => window.clearTimeout(timeout);
  }, [search]);

  const loadProfiles = useCallback(async () => {
    const requestId = ++requestSequence.current;
    setLoading(true);
    setLoadingMore(false);
    setError(null);
    setProfiles([]);
    setPage(1);
    setTotal(null);
    setHasMore(false);
    try {
      const response = await discoveryService.discover(
        1,
        PAGE_SIZE,
        searchQuery,
      );
      if (requestId !== requestSequence.current) return;
      setProfiles(response.data);
      setPage(1);
      setTotal(response.pagination.total);
      setHasMore(response.pagination.hasMore);
    } catch (loadError) {
      if (requestId === requestSequence.current) {
        setError(getErrorMessage(loadError));
      }
    } finally {
      if (requestId === requestSequence.current) setLoading(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    void loadProfiles();
  }, [loadProfiles]);

  async function loadMore() {
    const nextPage = page + 1;
    const requestId = requestSequence.current;
    setLoadingMore(true);
    setError(null);
    try {
      const response = await discoveryService.discover(
        nextPage,
        PAGE_SIZE,
        searchQuery,
      );
      if (requestId !== requestSequence.current) return;
      setProfiles((current) => [...current, ...response.data]);
      setPage(nextPage);
      setTotal(response.pagination.total);
      setHasMore(response.pagination.hasMore);
    } catch (loadError) {
      if (requestId === requestSequence.current) {
        setError(getErrorMessage(loadError));
      }
    } finally {
      if (requestId === requestSequence.current) setLoadingMore(false);
    }
  }

  async function handleAction(
    profile: SuggestedProfile,
    action: MatchAction | "REQUEST",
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
      setProfiles((current) =>
        current.filter((item) => item.userId !== profile.userId),
      );
      setTotal((current) => (current === null ? current : Math.max(0, current - 1)));
    } catch (actionFailure) {
      setActionError(getErrorMessage(actionFailure));
    } finally {
      setBusyUserId(null);
    }
  }

  return (
    <main className={`${appPageClassName} discovery-page`}>
      <AppHeader />

      <div className="discovery-content">
        <section className="discovery-intro" aria-labelledby="discovery-title">
          <div className="discovery-intro-copy">
            <p className="discovery-eyebrow">
              <Compass size={15} aria-hidden="true" />
              Votre prochaine rencontre
            </p>
            <h1 id="discovery-title">
              Découvrez vos <span>affinités.</span>
            </h1>
            <p>
              Des personnes à découvrir, sans pression. Prenez le temps de voir
              si le courant passe.
            </p>
          </div>
          <Link
            className="discovery-preferences-link"
            to="/onboarding/preferences"
          >
            <span className="discovery-preferences-icon">
              <SlidersHorizontal size={19} aria-hidden="true" />
            </span>
            <span>
              <strong>Vos préférences</strong>
              <small>Des suggestions qui vous ressemblent</small>
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>

        <div className="discovery-layout">
          <aside className="discovery-sidebar">
            <section className="discovery-guidance-card">
              <span className="discovery-guidance-icon">
                <Sparkles size={18} aria-hidden="true" />
              </span>
              <h2>À votre rythme</h2>
              <p>
                Un profil vous intrigue ? Faites le premier pas. La conversation
                commence quand l’envie est partagée.
              </p>
              <Link to="/security">
                Nos conseils de confiance
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </section>
          </aside>

          <section className="discovery-results" aria-labelledby="discovery-results-title">
            <div className="discovery-results-heading">
              <div>
                <p className="discovery-results-kicker">Les profils</p>
                <h2 id="discovery-results-title">À découvrir</h2>
              </div>
              <p className="discovery-result-count" aria-live="polite">
                {total === null
                  ? "Suggestions pour vous"
                  : searchQuery
                    ? `${total} résultat${total === 1 ? "" : "s"} pour « ${searchQuery} »`
                    : `${total} ${total === 1 ? "profil" : "profils"} suggéré${total === 1 ? "" : "s"}`}
              </p>
            </div>

            <form
              className="discovery-search"
              role="search"
              onSubmit={(event) => event.preventDefault()}
            >
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                aria-label="Rechercher un profil par nom"
                placeholder="Rechercher un nom"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              {search && (
                <button
                  type="button"
                  aria-label="Effacer la recherche"
                  onClick={() => setSearch("")}
                >
                  <X size={17} aria-hidden="true" />
                </button>
              )}
            </form>

            {notice && (
              <p className="discovery-feedback" role="status">
                {notice}
              </p>
            )}
            {actionError && (
              <p className="discovery-feedback is-error" role="alert">
                {actionError}
              </p>
            )}

            {error ? (
              <div className="discovery-state discovery-state-error" role="alert">
                <p>{error}</p>
                <button
                  className={outlineButtonClassName}
                  type="button"
                  onClick={() => {
                    if (profiles.length > 0) {
                      setError(null);
                      void loadMore();
                    } else {
                      void loadProfiles();
                    }
                  }}
                >
                  <RefreshCw size={15} aria-hidden="true" />
                  Réessayer
                </button>
              </div>
            ) : loading ? (
              <div className="discovery-state" role="status">
                <span className="discovery-loading-dot" />
                Recherche de profils…
              </div>
            ) : profiles.length === 0 ? (
              <div className="discovery-state discovery-empty-state">
                <span className="discovery-empty-icon">
                  <Heart size={23} aria-hidden="true" />
                </span>
                <h3>
                  {searchQuery
                    ? "Aucun profil trouvé"
                    : "De nouvelles rencontres arrivent bientôt"}
                </h3>
                <p>
                  {searchQuery
                    ? `Aucun profil ne correspond au nom « ${searchQuery} ». Essayez une autre recherche.`
                    : "Nous n’avons pas de profil à vous proposer pour le moment. Revenez un peu plus tard."}
                </p>
                <button
                  className={outlineButtonClassName}
                  type="button"
                  onClick={() => {
                    if (searchQuery) {
                      setSearch("");
                    } else {
                      void loadProfiles();
                    }
                  }}
                >
                  {searchQuery ? (
                    <>
                      <X size={15} aria-hidden="true" />
                      Effacer la recherche
                    </>
                  ) : (
                    <>
                      <RefreshCw size={15} aria-hidden="true" />
                      Actualiser
                    </>
                  )}
                </button>
              </div>
            ) : (
              <>
                <div className="discovery-profile-grid">
                  {profiles.map((profile) => (
                    <ProfileCard
                      key={profile.userId}
                      profile={profile}
                      busy={busyUserId === profile.userId}
                      onLike={() => void handleAction(profile, "LIKED")}
                      onSkip={() => void handleAction(profile, "SKIPPED")}
                      onRequest={() => void handleAction(profile, "REQUEST")}
                    />
                  ))}
                </div>
                {hasMore && (
                  <button
                    className={`${outlineButtonClassName} discovery-load-more`}
                    type="button"
                    onClick={() => void loadMore()}
                    disabled={loadingMore}
                  >
                    {loadingMore ? "Chargement…" : "Voir plus de profils"}
                    {!loadingMore && <ArrowRight size={15} aria-hidden="true" />}
                  </button>
                )}
              </>
            )}
          </section>
        </div>
      </div>

      <footer className={appFooterClassName}>
        YAMOH · Des rencontres qui ont du sens. 21 ans et plus.
      </footer>
    </main>
  );
}
