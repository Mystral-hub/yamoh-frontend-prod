import {
  ArrowLeft,
  Check,
  ImagePlus,
  LoaderCircle,
  MessageCircle,
  Send,
  Smile,
  UserRound,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { Socket } from "socket.io-client";
import AppHeader from "../../../components/layout/AppHeader";
import { ApiError } from "../../../services/api/apiClient";
import { authStorageKeys } from "../../../services/storage";
import {
  messagingService,
  type ConversationMessage,
  type ConversationSummary,
  type MessageReaction,
  type MessageReactionType,
} from "../services/messagingService";
import { createMessagingSocket } from "../services/realtimeService";
import "./MessagesPage.css";

const reactionOptions: { type: MessageReactionType; emoji: string }[] = [
  { type: "HEART", emoji: "❤️" },
  { type: "LAUGH", emoji: "😂" },
  { type: "THUMBS_UP", emoji: "👍" },
  { type: "WOW", emoji: "😮" },
  { type: "SAD", emoji: "😢" },
  { type: "PRAY", emoji: "🙏" },
];

function getStoredUserId(): string | null {
  const storedUser = localStorage.getItem(authStorageKeys.user);
  if (!storedUser) return null;

  try {
    const parsed: unknown = JSON.parse(storedUser);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "id" in parsed &&
      typeof parsed.id === "string"
    ) {
      return parsed.id;
    }
  } catch {
    return null;
  }
  return null;
}

function displayName(conversation: ConversationSummary): string {
  const profile = conversation.participant?.profile;
  return profile
    ? `${profile.firstName} ${profile.lastName}`.trim()
    : "Connexion";
}

function formatTime(value: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function errorMessage(error: unknown): string {
  return error instanceof ApiError
    ? error.message
    : "Une erreur est survenue. Réessayez.";
}

function upsertMessage(
  messages: ConversationMessage[],
  incoming: ConversationMessage,
): ConversationMessage[] {
  const existingIndex = messages.findIndex(
    (message) => message.id === incoming.id,
  );
  const updated =
    existingIndex === -1
      ? [...messages, incoming]
      : messages.map((message, index) =>
          index === existingIndex ? { ...message, ...incoming } : message,
        );
  return updated.sort(
    (first, second) =>
      new Date(first.createdAt).getTime() -
      new Date(second.createdAt).getTime(),
  );
}

function updateMessageReaction(
  messages: ConversationMessage[],
  messageId: string,
  reaction: MessageReaction,
): ConversationMessage[] {
  return messages.map((message) => {
    if (message.id !== messageId) return message;
    const reactions = message.reactions ?? [];
    return {
      ...message,
      reactions: [
        ...reactions.filter((item) => item.userId !== reaction.userId),
        reaction,
      ],
    };
  });
}

export default function MessagesPage() {
  const currentUserId = useMemo(getStoredUserId, []);
  const location = useLocation();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    null,
  );
  const [messages, setMessages] = useState<ConversationMessage[]>([]);
  const [messagesPage, setMessagesPage] = useState(1);
  const [messagesTotalPages, setMessagesTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendingMessageId, setSendingMessageId] = useState<string | null>(null);
  const [pageError, setPageError] = useState("");
  const [socketConnected, setSocketConnected] = useState(false);
  const [socketError, setSocketError] = useState("");
  const [reactionMessageId, setReactionMessageId] = useState<string | null>(
    null,
  );
  const [busyReactionId, setBusyReactionId] = useState<string | null>(null);

  const socketRef = useRef<Socket | null>(null);
  const activeConversationRef = useRef<string | null>(null);
  const joinedConversationRef = useRef<string | null>(null);
  const requestedContactIdRef = useRef<string | null>(
    new URLSearchParams(location.search).get("contact"),
  );
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const pendingMessageSequence = useRef(0);
  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeConversationId,
  );

  const refreshConversations = useCallback(async () => {
    setLoadingConversations(true);
    setPageError("");
    try {
      const response = await messagingService.listConversations();
      const requestedContactId = requestedContactIdRef.current;
      const requestedConversation = requestedContactId
        ? response.data.find(
            (item) => item.participant?.userId === requestedContactId,
          )
        : null;
      setConversations(response.data);
      setActiveConversationId((current) => {
        if (requestedContactId) return requestedConversation?.id ?? null;
        return current && response.data.some((item) => item.id === current)
          ? current
          : (response.data[0]?.id ?? null);
      });
      if (requestedContactId && !requestedConversation) {
        setPageError(
          "La conversation correspondant à ce contact est introuvable. Actualisez vos connexions puis réessayez.",
        );
      }
    } catch (error) {
      setPageError(errorMessage(error));
    } finally {
      setLoadingConversations(false);
    }
  }, []);

  useEffect(() => {
    void refreshConversations();
  }, [refreshConversations]);

  useEffect(() => {
    activeConversationRef.current = activeConversationId;
  }, [activeConversationId]);

  useEffect(() => {
    const realtime = createMessagingSocket();
    const socket = realtime.socket;
    socketRef.current = socket;

    const handleConnected = () => {
      setSocketConnected(true);
      setSocketError("");
    };
    const markDisconnected = () => {
      setSocketConnected(false);
      joinedConversationRef.current = null;
    };
    const handleConnectionError = () => {
      setSocketConnected(false);
      setSocketError("Temps réel indisponible. Rechargez les messages pour synchroniser.");
    };
    const handleIncomingMessage = (message: ConversationMessage) => {
      setConversations((current) =>
        current
          .map((conversation) =>
            conversation.id !== message.conversationId
              ? conversation
              : {
                  ...conversation,
                  updatedAt: message.createdAt,
                  lastMessage: {
                    id: message.id,
                    senderId: message.senderId,
                    content: message.content,
                    hasImage: message.hasImage,
                    imageUrl: message.imageUrl,
                    createdAt: message.createdAt,
                  },
                  unreadCount:
                    message.conversationId === activeConversationRef.current ||
                    message.senderId === currentUserId
                      ? 0
                      : conversation.unreadCount + 1,
                },
          )
          .sort(
            (first, second) =>
              new Date(second.updatedAt).getTime() -
              new Date(first.updatedAt).getTime(),
          ),
      );

      if (message.conversationId === activeConversationRef.current) {
        setMessages((current) => upsertMessage(current, message));
        if (message.senderId !== currentUserId) {
          void messagingService
            .markRead(message.conversationId)
            .catch((error: unknown) => setPageError(errorMessage(error)));
        }
      }
    };
    const handleReaction = (
      reaction: MessageReaction & { messageId: string },
    ) => {
      setMessages((current) =>
        updateMessageReaction(current, reaction.messageId, reaction),
      );
    };
    const handleReactionRemoved = (event: {
      messageId: string;
      userId: string;
    }) => {
      setMessages((current) =>
        current.map((message) =>
          message.id !== event.messageId
            ? message
            : {
                ...message,
                reactions: (message.reactions ?? []).filter(
                  (reaction) => reaction.userId !== event.userId,
                ),
              },
        ),
      );
    };
    const handleNewNotification = (notification: { type?: string }) => {
      if (notification.type === "NEW_MESSAGE") {
        void refreshConversations();
      }
    };

    socket.on("connect", handleConnected);
    socket.on("disconnect", markDisconnected);
    socket.on("connect_error", handleConnectionError);
    socket.on("message:new", handleIncomingMessage);
    socket.on("message:reaction", handleReaction);
    socket.on("message:reaction:removed", handleReactionRemoved);
    socket.on("notification:new", handleNewNotification);

    return () => {
      socket.off("connect", handleConnected);
      socket.off("disconnect", markDisconnected);
      socket.off("connect_error", handleConnectionError);
      socket.off("message:new", handleIncomingMessage);
      socket.off("message:reaction", handleReaction);
      socket.off("message:reaction:removed", handleReactionRemoved);
      socket.off("notification:new", handleNewNotification);
      realtime.disconnect();
      socketRef.current = null;
    };
  }, [currentUserId, refreshConversations]);

  useEffect(() => {
    const socket = socketRef.current;
    if (!socket?.connected) return;

    const previousConversationId = joinedConversationRef.current;
    if (previousConversationId && previousConversationId !== activeConversationId) {
      socket.emit("conversation:leave", {
        conversationId: previousConversationId,
      });
      joinedConversationRef.current = null;
    }
    if (!activeConversationId) return;
    socket.emit(
      "conversation:join",
      { conversationId: activeConversationId },
      (result?: { ok?: boolean }) => {
        if (result?.ok) {
          joinedConversationRef.current = activeConversationId;
        } else {
          setSocketError("Impossible de rejoindre cette conversation en direct.");
        }
      },
    );
  }, [activeConversationId, socketConnected]);

  useEffect(() => {
    if (!activeConversationId) {
      setMessages([]);
      return;
    }

    let cancelled = false;
    setMessages([]);
    setLoadingMessages(true);
    setMessagesPage(1);
    setMessagesTotalPages(1);
    setPageError("");

    messagingService
      .getMessages(activeConversationId)
      .then((response) => {
        if (cancelled) return;
        setMessages([...response.data].reverse());
        setMessagesTotalPages(response.meta.totalPages);
      })
      .catch((error: unknown) => {
        if (!cancelled) setPageError(errorMessage(error));
      })
      .finally(() => {
        if (!cancelled) setLoadingMessages(false);
      });

    messagingService
      .markRead(activeConversationId)
      .then(() => {
        if (!cancelled) {
          setConversations((current) =>
            current.map((conversation) =>
              conversation.id === activeConversationId
                ? { ...conversation, unreadCount: 0 }
                : conversation,
            ),
          );
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) setPageError(errorMessage(error));
      });

    return () => {
      cancelled = true;
    };
  }, [activeConversationId]);

  useEffect(() => {
    const messagesEnd = messagesEndRef.current;
    if (typeof messagesEnd?.scrollIntoView === "function") {
      messagesEnd.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const filteredConversations = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("fr");
    if (!normalizedSearch) return conversations;
    return conversations.filter((conversation) =>
      displayName(conversation).toLocaleLowerCase("fr").includes(normalizedSearch),
    );
  }, [conversations, search]);

  async function loadOlderMessages() {
    if (!activeConversationId || loadingOlder || messagesPage >= messagesTotalPages) {
      return;
    }
    const nextPage = messagesPage + 1;
    setLoadingOlder(true);
    setPageError("");
    try {
      const response = await messagingService.getMessages(
        activeConversationId,
        nextPage,
      );
      setMessages((current) =>
        [...response.data].reverse().reduce(
          (merged, message) => upsertMessage(merged, message),
          current,
        ),
      );
      setMessagesPage(nextPage);
    } catch (error) {
      setPageError(errorMessage(error));
    } finally {
      setLoadingOlder(false);
    }
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeConversation || activeConversation.closedAt || sending) return;
    const content = draft.trim();
    const image = selectedImage;
    if (!content && !image) return;

    const conversationId = activeConversation.id;
    const pendingMessageId = `pending-${++pendingMessageSequence.current}`;
    const pendingMessage: ConversationMessage = {
      id: pendingMessageId,
      conversationId,
      senderId: currentUserId ?? "",
      content: content || null,
      hasImage: Boolean(image),
      imageUrl: null,
      createdAt: new Date().toISOString(),
      reactions: [],
    };
    setSending(true);
    setSendingMessageId(pendingMessageId);
    setPageError("");
    setDraft("");
    setSelectedImage(null);
    setMessages((current) => upsertMessage(current, pendingMessage));

    try {
      const message = image
        ? await messagingService.sendImage(
            conversationId,
            image,
            content,
          )
        : await messagingService.sendText(conversationId, content);
      setMessages((current) => {
        const withoutPending = current.filter(
          (item) => item.id !== pendingMessageId,
        );
        return activeConversationRef.current === message.conversationId
          ? upsertMessage(withoutPending, message)
          : withoutPending;
      });
      setConversations((current) =>
        current.map((conversation) =>
          conversation.id !== message.conversationId
            ? conversation
            : {
                ...conversation,
                updatedAt: message.createdAt,
                lastMessage: {
                  id: message.id,
                  senderId: message.senderId,
                  content: message.content,
                  hasImage: message.hasImage,
                  imageUrl: message.imageUrl,
                  createdAt: message.createdAt,
                },
              },
        ),
      );
    } catch (error) {
      setPageError(errorMessage(error));
      setMessages((current) =>
        current.filter((message) => message.id !== pendingMessageId),
      );
      if (activeConversationRef.current === conversationId) {
        setDraft((current) => current || content);
        if (image) setSelectedImage((current) => current ?? image);
      }
    } finally {
      setSending(false);
      setSendingMessageId(null);
    }
  }

  async function toggleReaction(
    message: ConversationMessage,
    type: MessageReactionType,
  ) {
    if (!currentUserId || busyReactionId) return;
    setBusyReactionId(message.id);
    setPageError("");
    try {
      const currentReaction = message.reactions?.find(
        (reaction) => reaction.userId === currentUserId,
      );
      if (currentReaction?.type === type) {
        await messagingService.removeReaction(message.id);
        setMessages((current) =>
          current.map((item) =>
            item.id !== message.id
              ? item
              : {
                  ...item,
                  reactions: (item.reactions ?? []).filter(
                    (reaction) => reaction.userId !== currentUserId,
                  ),
                },
          ),
        );
      } else {
        const reaction = await messagingService.setReaction(message.id, type);
        setMessages((current) =>
          updateMessageReaction(current, message.id, reaction),
        );
      }
    } catch (error) {
      setPageError(errorMessage(error));
    } finally {
      setBusyReactionId(null);
      setReactionMessageId(null);
    }
  }

  const isReadOnly = Boolean(activeConversation?.closedAt);

  function clearContactTarget() {
    requestedContactIdRef.current = null;
    if (location.search) {
      navigate(location.pathname, { replace: true });
    }
  }

  return (
    <main className="messages-screen">
      <AppHeader />
      <div className="messages-content">
        <div className="messages-page-heading">
          <div>
            <p className="messages-eyebrow">Un espace pour faire connaissance</p>
            <h1>Messages</h1>
          </div>
          <div
            className={`realtime-status${socketConnected ? " is-online" : ""}`}
            aria-live="polite"
          >
            <span />
            {socketConnected ? "Connecté en direct" : "Connexion au temps réel…"}
          </div>
        </div>

        {pageError && (
          <div className="messages-alert" role="alert">
            <p>{pageError}</p>
            <button type="button" onClick={() => void refreshConversations()}>
              Réessayer
            </button>
          </div>
        )}
        {socketError && (
          <p className="messages-connection-note" role="status">
            {socketError}
          </p>
        )}

        <div
          className={`messages-shell${activeConversationId ? " has-active-conversation" : ""}`}
        >
          <aside className="messages-sidebar" aria-label="Liste des conversations">
            <div className="messages-sidebar-heading">
              <div>
                <h2>Conversations</h2>
                <span>{conversations.length} échange(s)</span>
              </div>
              <MessageCircle size={21} aria-hidden="true" />
            </div>
            <label className="conversation-search">
              <span className="sr-only">Rechercher une conversation</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher un prénom"
              />
            </label>

            {loadingConversations ? (
              <div className="messages-list-status">
                <LoaderCircle className="spin" size={22} />
                <span>Chargement des conversations…</span>
              </div>
            ) : filteredConversations.length > 0 ? (
              <div className="conversation-list">
                {filteredConversations.map((conversation) => {
                  const name = displayName(conversation);
                  const profile = conversation.participant?.profile;
                  return (
                    <button
                      className={`conversation-row${conversation.id === activeConversationId ? " is-selected" : ""}`}
                      key={conversation.id}
                      type="button"
                      onClick={() => {
                        clearContactTarget();
                        setActiveConversationId(conversation.id);
                      }}
                    >
                      <span className="member-avatar">
                        {profile?.photoUrl ? (
                          <img src={profile.photoUrl} alt="" />
                        ) : (
                          <UserRound size={23} aria-hidden="true" />
                        )}
                      </span>
                      <span className="conversation-row-copy">
                        <span className="conversation-row-top">
                          <strong>{name}</strong>
                          {conversation.lastMessage && (
                            <time>{formatTime(conversation.lastMessage.createdAt)}</time>
                          )}
                        </span>
                        <span className="conversation-row-bottom">
                          <span>
                            {conversation.lastMessage?.hasImage
                              ? "Photo"
                              : conversation.lastMessage?.content ?? "Nouvelle conversation"}
                          </span>
                          {conversation.unreadCount > 0 && (
                            <span className="unread-count">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="conversation-empty">
                <MessageCircle size={28} aria-hidden="true" />
                <p>
                  {search
                    ? "Aucune conversation ne correspond à cette recherche."
                    : "Vos conversations apparaîtront ici après une connexion acceptée."}
                </p>
                {!search && <Link to="/connections">Voir mes connexions</Link>}
              </div>
            )}
          </aside>

          <section className="chat-panel" aria-label="Conversation sélectionnée">
            {activeConversation ? (
              <>
                <header className="chat-header">
                  <button
                    className="chat-back-button"
                    type="button"
                    aria-label="Retour aux conversations"
                    onClick={() => {
                      clearContactTarget();
                      setActiveConversationId(null);
                    }}
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <span className="member-avatar chat-header-avatar">
                    {activeConversation.participant?.profile?.photoUrl ? (
                      <img
                        src={activeConversation.participant.profile.photoUrl}
                        alt=""
                      />
                    ) : (
                      <UserRound size={24} aria-hidden="true" />
                    )}
                  </span>
                  <div className="chat-header-copy">
                    <h2>{displayName(activeConversation)}</h2>
                    <p>
                      {isReadOnly ? (
                        "Conversation en lecture seule"
                      ) : (
                        <>
                          <span className="online-dot" />
                          Connexion acceptée
                        </>
                      )}
                    </p>
                  </div>
                </header>

                <div className="chat-history" aria-live="polite">
                  {messagesTotalPages > messagesPage && (
                    <button
                      className="load-older-button"
                      type="button"
                      onClick={() => void loadOlderMessages()}
                      disabled={loadingOlder}
                    >
                      {loadingOlder ? "Chargement…" : "Voir les messages précédents"}
                    </button>
                  )}
                  {loadingMessages ? (
                    <div className="messages-list-status">
                      <LoaderCircle className="spin" size={22} />
                      <span>Chargement des messages…</span>
                    </div>
                  ) : messages.length > 0 ? (
                    messages.map((message) => {
                      const isPending = message.id === sendingMessageId;
                      const isOwnMessage =
                        message.senderId === currentUserId || isPending;
                      const ownReaction = message.reactions?.find(
                        (reaction) => reaction.userId === currentUserId,
                      );
                      return (
                        <article
                          className={`chat-message${isOwnMessage ? " is-own-message" : ""}`}
                          key={message.id}
                        >
                          <div className="message-bubble">
                            {message.hasImage && message.imageUrl && (
                              <a
                                className="message-image-link"
                                href={message.imageUrl}
                                target="_blank"
                                rel="noreferrer"
                              >
                                <img src={message.imageUrl} alt="Image partagée" />
                              </a>
                            )}
                            {message.content && <p>{message.content}</p>}
                            {isPending && message.hasImage && (
                              <p className="pending-image-note">
                                Photo en cours d’envoi…
                              </p>
                            )}
                            <time>
                              {formatTime(message.createdAt)}
                              {isPending ? (
                                <span
                                  className="message-send-status"
                                  role="status"
                                  aria-label="Envoi du message"
                                >
                                  <LoaderCircle
                                    className="spin"
                                    size={13}
                                    aria-hidden="true"
                                  />
                                </span>
                              ) : isOwnMessage ? (
                                <Check size={13} aria-label="Envoyé" />
                              ) : null}
                            </time>
                          </div>
                          {message.reactions && message.reactions.length > 0 && (
                            <div className="message-reactions" aria-label="Réactions">
                              {message.reactions.map((reaction) => (
                                <span key={reaction.userId}>
                                  {reactionOptions.find(
                                    (option) => option.type === reaction.type,
                                  )?.emoji ?? "❤️"}
                                </span>
                              ))}
                            </div>
                          )}
                          {!isReadOnly && !isPending && (
                            <div className="reaction-picker">
                              <button
                                className="reaction-toggle"
                                type="button"
                                aria-label={
                                  reactionMessageId === message.id
                                    ? "Fermer les réactions"
                                    : "Réagir au message"
                                }
                                onClick={() =>
                                  setReactionMessageId((current) =>
                                    current === message.id ? null : message.id,
                                  )
                                }
                              >
                                <Smile size={15} />
                                {ownReaction && (
                                  <span>
                                    {
                                      reactionOptions.find(
                                        (option) => option.type === ownReaction.type,
                                      )?.emoji
                                    }
                                  </span>
                                )}
                              </button>
                              {reactionMessageId === message.id && (
                                <div className="reaction-options">
                                  {reactionOptions.map((option) => (
                                    <button
                                      key={option.type}
                                      type="button"
                                      aria-label={`Réagir ${option.emoji}`}
                                      disabled={busyReactionId === message.id}
                                      onClick={() =>
                                        void toggleReaction(message, option.type)
                                      }
                                    >
                                      {option.emoji}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </article>
                      );
                    })
                  ) : (
                    <div className="chat-empty-state">
                      <span>
                        <MessageCircle size={26} />
                      </span>
                      <h3>Le début d’une belle conversation</h3>
                      <p>Un petit bonjour suffit pour faire le premier pas.</p>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {isReadOnly ? (
                  <div className="readonly-notice">
                    Cette conversation est conservée en lecture seule.
                  </div>
                ) : (
                  <form className="message-composer" onSubmit={sendMessage}>
                    {selectedImage && (
                      <div className="selected-image">
                        <span>{selectedImage.name}</span>
                        <button
                          type="button"
                          aria-label="Retirer la photo sélectionnée"
                          onClick={() => setSelectedImage(null)}
                        >
                          ×
                        </button>
                      </div>
                    )}
                    <div className="message-composer-row">
                      <label className="image-upload-button" title="Joindre une image">
                        <ImagePlus size={20} />
                        <span className="sr-only">Joindre une image</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                          onChange={(event) =>
                            setSelectedImage(event.target.files?.[0] ?? null)
                          }
                        />
                      </label>
                      <input
                        className="message-input"
                        type="text"
                        value={draft}
                        maxLength={4000}
                        onChange={(event) => setDraft(event.target.value)}
                        placeholder={
                          selectedImage ? "Ajouter une légende…" : "Écrire un message…"
                        }
                        aria-label="Écrire un message"
                      />
                      <button
                        className="send-message-button"
                        type="submit"
                        aria-label="Envoyer le message"
                        disabled={sending || (!draft.trim() && !selectedImage)}
                      >
                        {sending ? (
                          <LoaderCircle className="spin" size={19} />
                        ) : (
                          <Send size={18} />
                        )}
                      </button>
                    </div>
                    <p className="composer-hint">Jusqu’à 5 Mo par image</p>
                  </form>
                )}
              </>
            ) : (
              <div className="chat-no-selection">
                <span>
                  <MessageCircle size={34} />
                </span>
                <h2>Vos échanges, à votre rythme</h2>
                <p>
                  Choisissez une conversation pour retrouver vos messages et
                  continuer à faire connaissance.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
