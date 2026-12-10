import {
  ArrowUpRight,
  Bell,
  Check,
  Heart,
  LoaderCircle,
  MessageCircle,
  UserRound,
  UsersRound,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Socket } from "socket.io-client";
import AppHeader from "../../../components/layout/AppHeader";
import { ApiError } from "../../../services/api/apiClient";
import {
  notificationsService,
  type AppNotification,
  type NotificationType,
} from "../services/notificationsService";
import { createMessagingSocket } from "../services/realtimeService";
import "./NotificationsPage.css";

type NotificationFilter = "all" | "unread" | "read";

function errorMessage(error: unknown): string {
  return error instanceof ApiError
    ? error.message
    : "Une erreur est survenue. Réessayez.";
}

function titleFor(type: NotificationType): string {
  switch (type) {
    case "NEW_LIKE":
      return "Votre profil a plu";
    case "CONNECTION_REQUEST":
      return "Nouvelle demande de connexion";
    case "CONNECTION_ACCEPTED":
      return "Votre demande a été acceptée";
    case "NEW_MESSAGE":
      return "Nouveau message";
  }
}

function descriptionFor(notification: AppNotification): string {
  const actor = notification.actor?.firstName ?? "Un membre";
  switch (notification.type) {
    case "NEW_LIKE":
      return `${actor} a aimé votre profil.`;
    case "CONNECTION_REQUEST":
      return `${actor} souhaite faire votre connaissance.`;
    case "CONNECTION_ACCEPTED":
      return `${actor} a accepté votre demande. Votre conversation peut commencer.`;
    case "NEW_MESSAGE":
      return `${actor} vous a envoyé un message.`;
  }
}

function pathFor(type: NotificationType): string {
  switch (type) {
    case "NEW_LIKE":
      return "/discovery";
    case "CONNECTION_REQUEST":
    case "CONNECTION_ACCEPTED":
      return "/connections";
    case "NEW_MESSAGE":
      return "/messages";
  }
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function IconForNotification({ type }: { type: NotificationType }) {
  if (type === "NEW_LIKE") return <Heart size={20} aria-hidden="true" />;
  if (type === "NEW_MESSAGE")
    return <MessageCircle size={20} aria-hidden="true" />;
  if (type === "CONNECTION_REQUEST")
    return <UsersRound size={20} aria-hidden="true" />;
  return <Check size={20} aria-hidden="true" />;
}

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [filter, setFilter] = useState<NotificationFilter>("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [busyNotificationId, setBusyNotificationId] = useState<string | null>(
    null,
  );
  const [error, setError] = useState("");
  const [realtimeError, setRealtimeError] = useState("");
  const notificationIdsRef = useRef(new Set<string>());

  const refreshUnreadCount = useCallback(async () => {
    try {
      const response = await notificationsService.getUnreadCount();
      setUnreadCount(response.unreadCount);
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }, []);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await notificationsService.list(1);
      setNotifications((current) => {
        const merged = [...response.data, ...current];
        const unique = merged.filter(
          (item, index) =>
            merged.findIndex((candidate) => candidate.id === item.id) === index,
        );
        notificationIdsRef.current = new Set(unique.map((item) => item.id));
        return unique;
      });
      setUnreadCount(response.meta.unreadCount);
      setTotalPages(response.meta.totalPages);
      setPage(1);
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  useEffect(() => {
    const realtime = createMessagingSocket();
    const socket: Socket = realtime.socket;
    const handleNewNotification = (
      notification: Omit<AppNotification, "actor"> & {
        actor?: AppNotification["actor"];
      },
    ) => {
      const normalizedNotification: AppNotification = {
        ...notification,
        actor: notification.actor ?? null,
      };
      if (notificationIdsRef.current.has(normalizedNotification.id)) return;
      notificationIdsRef.current.add(normalizedNotification.id);
      setNotifications((current) =>
        current.some((item) => item.id === normalizedNotification.id)
          ? current
          : [normalizedNotification, ...current],
      );
      if (!normalizedNotification.readAt) {
        setUnreadCount((current) => current + 1);
      }
    };
    const handleConnected = () => setRealtimeError("");
    const handleConnectionError = () =>
      setRealtimeError(
        "Notifications en direct indisponibles. La liste reste consultable ici.",
      );
    const handleNotificationRead = (event: {
      id: string;
      readAt: string | null;
    }) => {
      setNotifications((current) =>
        current.map((item) =>
          item.id === event.id ? { ...item, readAt: event.readAt } : item,
        ),
      );
      void refreshUnreadCount();
    };

    socket.on("notification:new", handleNewNotification);
    socket.on("notification:read", handleNotificationRead);
    socket.on("connect", handleConnected);
    socket.on("connect_error", handleConnectionError);
    return () => {
      socket.off("notification:new", handleNewNotification);
      socket.off("notification:read", handleNotificationRead);
      socket.off("connect", handleConnected);
      socket.off("connect_error", handleConnectionError);
      realtime.disconnect();
    };
  }, [refreshUnreadCount]);

  const filteredNotifications = useMemo(
    () =>
      notifications.filter((notification) => {
        if (filter === "unread") return !notification.readAt;
        if (filter === "read") return Boolean(notification.readAt);
        return true;
      }),
    [filter, notifications],
  );

  async function loadMore() {
    if (loadingMore || page >= totalPages) return;
    const nextPage = page + 1;
    setLoadingMore(true);
    setError("");
    try {
      const response = await notificationsService.list(nextPage);
      setNotifications((current) => {
        const existingIds = new Set(current.map((item) => item.id));
        response.data.forEach((item) => notificationIdsRef.current.add(item.id));
        return [
          ...current,
          ...response.data.filter((item) => !existingIds.has(item.id)),
        ];
      });
      setPage(nextPage);
      setTotalPages(response.meta.totalPages);
      setUnreadCount(response.meta.unreadCount);
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setLoadingMore(false);
    }
  }

  async function markAsRead(notification: AppNotification): Promise<boolean> {
    if (notification.readAt) return true;
    if (busyNotificationId) return false;
    setBusyNotificationId(notification.id);
    setError("");
    try {
      const response = await notificationsService.markRead(notification.id);
      setNotifications((current) =>
        current.map((item) =>
          item.id === notification.id
            ? { ...item, readAt: response.readAt }
            : item,
        ),
      );
      await refreshUnreadCount();
      return true;
    } catch (requestError) {
      setError(errorMessage(requestError));
      return false;
    } finally {
      setBusyNotificationId(null);
    }
  }

  async function openNotification(notification: AppNotification) {
    if (!notification.readAt) {
      const marked = await markAsRead(notification);
      if (!marked) return;
    }
    navigate(pathFor(notification.type));
  }

  return (
    <main className="notifications-screen">
      <AppHeader />
      <div className="notifications-content">
        <header className="notifications-heading">
          <div className="notifications-title-icon">
            <Bell size={22} aria-hidden="true" />
          </div>
          <div>
            <p className="notifications-eyebrow">Vos actualités YAMOH</p>
            <h1>Notifications</h1>
            <p className="notifications-subtitle">
              {unreadCount > 0
                ? `${unreadCount} notification${unreadCount > 1 ? "s" : ""} à découvrir`
                : "Vous êtes à jour. Les nouvelles interactions apparaîtront ici."}
            </p>
          </div>
          <div className="notifications-unread-pill">
            <span>{unreadCount}</span>
            non lue{unreadCount > 1 ? "s" : ""}
          </div>
        </header>

        <nav className="notification-filters" aria-label="Filtrer les notifications">
          {(
            [
              ["all", "Toutes"],
              ["unread", "Non lues"],
              ["read", "Lues"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              className={filter === value ? "is-active" : ""}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
              {value === "unread" && unreadCount > 0 && (
                <span>{unreadCount}</span>
              )}
            </button>
          ))}
        </nav>

        {error && (
          <div className="notifications-error" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => void loadNotifications()}>
              Réessayer
            </button>
          </div>
        )}
        {realtimeError && (
          <p className="notifications-realtime-note" role="status">
            {realtimeError}
          </p>
        )}

        <section
          className="notification-list"
          aria-label="Liste des notifications"
          aria-busy={loading}
        >
          {loading ? (
            <div className="notification-state">
              <LoaderCircle className="spin" size={24} />
              <p>Chargement de vos notifications…</p>
            </div>
          ) : filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <article
                className={`notification-card${notification.readAt ? "" : " is-unread"}`}
                key={notification.id}
              >
                <div className="notification-avatar">
                  {notification.actor?.photoUrl ? (
                    <img src={notification.actor.photoUrl} alt="" />
                  ) : notification.actor ? (
                    <span>{notification.actor.firstName?.[0] ?? <UserRound />}</span>
                  ) : (
                    <IconForNotification type={notification.type} />
                  )}
                  <span className="notification-type-icon">
                    <IconForNotification type={notification.type} />
                  </span>
                </div>
                <div className="notification-copy">
                  <div className="notification-card-heading">
                    <h2>{titleFor(notification.type)}</h2>
                    {!notification.readAt && (
                      <span className="notification-unread-dot" aria-label="Non lue" />
                    )}
                  </div>
                  <p>{descriptionFor(notification)}</p>
                  <time dateTime={notification.createdAt}>
                    {formatDate(notification.createdAt)}
                  </time>
                </div>
                <div className="notification-actions">
                  <button
                    className="notification-open-button"
                    type="button"
                    onClick={() => void openNotification(notification)}
                  >
                    Ouvrir
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                  {!notification.readAt && (
                    <button
                      className="notification-read-button"
                      type="button"
                      disabled={busyNotificationId === notification.id}
                      onClick={() => void markAsRead(notification)}
                    >
                      {busyNotificationId === notification.id ? (
                        <LoaderCircle className="spin" size={16} />
                      ) : (
                        <>
                          <Check size={15} aria-hidden="true" />
                          Marquer lue
                        </>
                      )}
                    </button>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div className="notification-state notification-empty">
              <span>
                <Bell size={28} aria-hidden="true" />
              </span>
              <h2>
                {filter === "unread"
                  ? "Aucune notification non lue"
                  : filter === "read"
                    ? "Aucune notification lue"
                    : "Pas encore de notification"}
              </h2>
              <p>
                {filter === "all"
                  ? "Les likes, demandes et messages importants seront regroupés ici."
                  : "Essayez un autre filtre pour consulter vos notifications."}
              </p>
            </div>
          )}
        </section>

        {!loading && page < totalPages && (
          <button
            className="load-notifications-button"
            type="button"
            disabled={loadingMore}
            onClick={() => void loadMore()}
          >
            {loadingMore ? (
              <>
                <LoaderCircle className="spin" size={17} />
                Chargement…
              </>
            ) : (
              "Charger plus"
            )}
          </button>
        )}
      </div>
    </main>
  );
}
