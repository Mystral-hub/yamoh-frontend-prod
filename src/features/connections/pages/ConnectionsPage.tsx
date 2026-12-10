import {
  ArrowRight,
  Check,
  Clock3,
  Heart,
  LoaderCircle,
  MessageCircle,
  RefreshCw,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import { Link } from "react-router-dom";
import AppHeader from "../../../components/layout/AppHeader";
import { ApiError } from "../../../services/api/apiClient";
import { authStorageKeys } from "../../../services/storage";
import {
  connectionsService,
  type ConnectionMember,
  type ConnectionRecord,
} from "../services/connectionsService";
import { createMessagingSocket } from "../services/realtimeService";
import "./ConnectionsPage.css";

type ConnectionsTab = "received" | "sent" | "accepted";

function getStoredUserId(): string | null {
  const storedUser = localStorage.getItem(authStorageKeys.user);
  if (!storedUser) return null;

  try {
    const user: unknown = JSON.parse(storedUser);
    if (
      typeof user === "object" &&
      user !== null &&
      "id" in user &&
      typeof user.id === "string"
    ) {
      return user.id;
    }
  } catch {
    return null;
  }
  return null;
}

const tabLabels: Record<ConnectionsTab, string> = {
  received: "Reçues",
  sent: "Envoyées",
  accepted: "Mes connexions",
};

function getErrorMessage(error: unknown): string {
  return error instanceof ApiError
    ? error.message
    : "Impossible de charger vos connexions. Vérifiez votre connexion puis réessayez.";
}

function memberName(member: ConnectionMember): string {
  const profile = member.profile;
  if (!profile) return "Profil indisponible";
  return `${profile.firstName} ${profile.lastName}`.trim() || "Membre";
}

function memberInitial(member: ConnectionMember): string {
  return member.profile?.firstName.slice(0, 1).toLocaleUpperCase("fr-FR") || "Y";
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(date);
}

function Avatar({ member }: { member: ConnectionMember }) {
  return (
    <span className="connection-avatar" aria-hidden="true">
      {memberInitial(member)}
    </span>
  );
}

function ProfileName({ member }: { member: ConnectionMember }) {
  return (
    <span className="connection-person-name">
      {memberName(member)}
    </span>
  );
}

function ConversationLink({ member }: { member: ConnectionMember }) {
  return (
    <Link
      className="connection-action connection-action-primary"
      to={{
        pathname: "/messages",
        search: `?contact=${encodeURIComponent(member.id)}`,
      }}
    >
      <MessageCircle size={16} aria-hidden="true" />
      Envoyer un message
      <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}

export default function ConnectionsPage() {
  const [currentUserId] = useState(getStoredUserId);
  const [tab, setTab] = useState<ConnectionsTab>("received");
  const [received, setReceived] = useState<ConnectionRecord[]>([]);
  const [sent, setSent] = useState<ConnectionRecord[]>([]);
  const [accepted, setAccepted] = useState<ConnectionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [socketConnected, setSocketConnected] = useState(false);
  const [realtimeError, setRealtimeError] = useState("");
  const requestSequence = useRef(0);

  const refreshConnections = useCallback(async () => {
    const requestId = ++requestSequence.current;
    setLoading(true);
    setError("");
    try {
      const [receivedResponse, sentResponse, acceptedResponse] =
        await Promise.all([
          connectionsService.listReceived(),
          connectionsService.listSent(),
          connectionsService.listAccepted(),
        ]);
      if (requestId !== requestSequence.current) return;
      setReceived(receivedResponse.data);
      setSent(sentResponse.data);
      setAccepted(acceptedResponse.data);
    } catch (loadError) {
      if (requestId === requestSequence.current) {
        setError(getErrorMessage(loadError));
      }
    } finally {
      if (requestId === requestSequence.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshConnections();
  }, [refreshConnections]);

  useEffect(() => {
    const realtime = createMessagingSocket();
    const socket: Socket = realtime.socket;
    const handleConnected = () => {
      setSocketConnected(true);
      setRealtimeError("");
    };
    const handleDisconnected = () => setSocketConnected(false);
    const handleConnectionError = () => {
      setSocketConnected(false);
      setRealtimeError(
        "Le direct est momentanément indisponible. Vos données seront actualisées à votre retour.",
      );
    };
    const handleConnectionUpdated = () => {
      void refreshConnections();
    };

    socket.on("connect", handleConnected);
    socket.on("disconnect", handleDisconnected);
    socket.on("connect_error", handleConnectionError);
    socket.on("connection:updated", handleConnectionUpdated);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refreshConnections();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      socket.off("connect", handleConnected);
      socket.off("disconnect", handleDisconnected);
      socket.off("connect_error", handleConnectionError);
      socket.off("connection:updated", handleConnectionUpdated);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      realtime.disconnect();
    };
  }, [refreshConnections]);

  async function acceptRequest(connection: ConnectionRecord) {
    setBusyId(connection.id);
    setError("");
    setNotice("");
    try {
      const acceptedConnection = await connectionsService.acceptRequest(
        connection.id,
      );
      setReceived((current) =>
        current.filter((item) => item.id !== connection.id),
      );
      setAccepted((current) => [
        acceptedConnection,
        ...current.filter((item) => item.id !== acceptedConnection.id),
      ]);
      setTab("accepted");
      setNotice(
        `${memberName(connection.requester)} est maintenant dans vos connexions.`,
      );
    } catch (actionError) {
      setError(getErrorMessage(actionError));
    } finally {
      setBusyId(null);
    }
  }

  async function rejectRequest(connection: ConnectionRecord) {
    setBusyId(connection.id);
    setError("");
    setNotice("");
    try {
      await connectionsService.rejectRequest(connection.id);
      setReceived((current) =>
        current.filter((item) => item.id !== connection.id),
      );
      setNotice("La demande a été refusée.");
    } catch (actionError) {
      setError(getErrorMessage(actionError));
    } finally {
      setBusyId(null);
    }
  }

  async function cancelRequest(connection: ConnectionRecord) {
    setBusyId(connection.id);
    setError("");
    setNotice("");
    try {
      await connectionsService.cancelRequest(connection.id);
      setSent((current) => current.filter((item) => item.id !== connection.id));
      setNotice("Votre demande a été annulée.");
    } catch (actionError) {
      setError(getErrorMessage(actionError));
    } finally {
      setBusyId(null);
    }
  }

  const activeItems =
    tab === "received" ? received : tab === "sent" ? sent : accepted;

  return (
    <main className="connections-screen">
      <AppHeader />
      <div className="connections-content">
        <header className="connections-hero">
          <div className="connections-hero-copy">
            <p className="connections-eyebrow">
              <Heart size={15} aria-hidden="true" />
              Des rencontres qui se choisissent à deux
            </p>
            <h1>Mes connexions</h1>
            <p>
              Retrouvez vos demandes et les personnes avec qui le courant passe.
            </p>
          </div>
          <div className="connections-summary" aria-label="Résumé des connexions">
            <span className="connections-summary-icon">
              <UsersRound size={20} aria-hidden="true" />
            </span>
            <span>
              <strong>{accepted.length}</strong>
              <small>
                {accepted.length === 1 ? "connexion" : "connexions"}
              </small>
            </span>
          </div>
        </header>

        <section className="connections-board" aria-label="Gestion des connexions">
          <nav className="connections-tabs" aria-label="Catégories de connexions">
            {(Object.keys(tabLabels) as ConnectionsTab[]).map((value) => {
              const count =
                value === "received"
                  ? received.length
                  : value === "sent"
                    ? sent.length
                    : accepted.length;
              return (
                <button
                  key={value}
                  className={`connections-tab${tab === value ? " is-active" : ""}`}
                  type="button"
                  aria-pressed={tab === value}
                  onClick={() => {
                    setTab(value);
                    setNotice("");
                  }}
                >
                  {tabLabels[value]}
                  <span>{count}</span>
                </button>
              );
            })}
            <span
              className={`connections-live-status${socketConnected ? " is-online" : ""}`}
              aria-live="polite"
            >
              <span />
              {socketConnected ? "À jour" : "Connexion…"}
            </span>
          </nav>

          {error && (
            <div className="connections-alert" role="alert">
              <p>{error}</p>
              <button
                type="button"
                onClick={() => void refreshConnections()}
                aria-label="Réessayer de charger les connexions"
              >
                <RefreshCw size={16} aria-hidden="true" />
                Réessayer
              </button>
            </div>
          )}
          {realtimeError && (
            <p className="connections-realtime-note" role="status">
              {realtimeError}
            </p>
          )}
          {notice && (
            <p className="connections-notice" role="status">
              <Check size={16} aria-hidden="true" />
              {notice}
            </p>
          )}

          <div
            className="connections-list"
            aria-label={tabLabels[tab]}
            aria-busy={loading}
          >
            {loading ? (
              <div className="connections-state" role="status">
                <LoaderCircle className="connections-spin" size={24} />
                <p>Actualisation de vos connexions…</p>
              </div>
            ) : error ? null : activeItems.length === 0 ? (
              <div className="connections-state connections-empty">
                <span className="connections-empty-icon">
                  {tab === "received" ? (
                    <Sparkles size={24} aria-hidden="true" />
                  ) : tab === "sent" ? (
                    <Clock3 size={24} aria-hidden="true" />
                  ) : (
                    <UsersRound size={24} aria-hidden="true" />
                  )}
                </span>
                <h2>
                  {tab === "received"
                    ? "Aucune demande pour le moment"
                    : tab === "sent"
                      ? "Aucune demande envoyée en attente"
                      : "Vos prochaines connexions commencent ici"}
                </h2>
                <p>
                  {tab === "received"
                    ? "Les demandes de rencontre reçues apparaîtront ici."
                    : tab === "sent"
                      ? "Quand vous invitez quelqu’un, vous pourrez suivre sa réponse ici."
                      : "Quand une demande sera acceptée, vous pourrez écrire à votre contact depuis cette page."}
                </p>
                {tab === "accepted" && (
                  <Link className="connections-browse-link" to="/discovery">
                    Découvrir des profils
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </div>
            ) : (
              activeItems.map((connection) => {
                const connectedPerson =
                  tab === "received"
                    ? connection.requester
                    : tab === "sent"
                      ? connection.receiver
                      : connection.requesterId === currentUserId
                        ? connection.receiver
                        : connection.requester;
                const personName = memberName(connectedPerson);
                const date =
                  tab === "accepted"
                    ? connection.respondedAt ?? connection.createdAt
                    : connection.createdAt;

                return (
                  <article className="connection-card" key={connection.id}>
                    <Avatar member={connectedPerson} />
                    <div className="connection-card-copy">
                      <div className="connection-card-heading">
                        <ProfileName member={connectedPerson} />
                        <span
                          className={`connection-status${tab === "accepted" ? " is-accepted" : ""}`}
                        >
                          {tab === "received" ? (
                            <>
                              <Sparkles size={13} aria-hidden="true" />
                              Nouvelle demande
                            </>
                          ) : tab === "sent" ? (
                            <>
                              <Clock3 size={13} aria-hidden="true" />
                              En attente
                            </>
                          ) : (
                            <>
                              <Check size={13} aria-hidden="true" />
                              Connectés
                            </>
                          )}
                        </span>
                      </div>
                      <p className="connection-card-date">
                        {tab === "received"
                          ? "Demande reçue"
                          : tab === "sent"
                            ? "Demande envoyée"
                            : "Connexion établie"}
                        {date && <> · {formatDate(date)}</>}
                      </p>
                      <p className="connection-card-description">
                        {tab === "received"
                          ? `${personName} souhaite faire votre connaissance.`
                          : tab === "sent"
                            ? `Votre invitation à ${personName} attend une réponse.`
                            : "Vous pouvez maintenant échanger ensemble."}
                      </p>
                    </div>
                    <div className="connection-card-actions">
                      {tab === "received" ? (
                        <>
                          <button
                            className="connection-action connection-action-primary"
                            type="button"
                            disabled={busyId !== null}
                            aria-label={`Accepter la demande de ${personName}`}
                            onClick={() => void acceptRequest(connection)}
                          >
                            {busyId === connection.id ? (
                              <LoaderCircle className="connections-spin" size={16} />
                            ) : (
                              <Check size={16} aria-hidden="true" />
                            )}
                            Accepter
                          </button>
                          <button
                            className="connection-action connection-action-secondary"
                            type="button"
                            disabled={busyId !== null}
                            aria-label={`Refuser la demande de ${personName}`}
                            onClick={() => void rejectRequest(connection)}
                          >
                            <X size={16} aria-hidden="true" />
                            Refuser
                          </button>
                        </>
                      ) : tab === "sent" ? (
                        <button
                          className="connection-action connection-action-secondary"
                          type="button"
                          disabled={busyId !== null}
                          aria-label={`Annuler la demande à ${personName}`}
                          onClick={() => void cancelRequest(connection)}
                        >
                          {busyId === connection.id ? (
                            <LoaderCircle className="connections-spin" size={16} />
                          ) : (
                            <X size={16} aria-hidden="true" />
                          )}
                          Annuler
                        </button>
                      ) : (
                        <ConversationLink member={connectedPerson} />
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </div>
      <footer className="connections-footer">
        YAMOH · Des rencontres qui ont du sens. 21 ans et plus.
      </footer>
    </main>
  );
}
