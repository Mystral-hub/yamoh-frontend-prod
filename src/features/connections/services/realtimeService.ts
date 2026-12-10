import { io } from "socket.io-client";
import { apiBaseUrl } from "../../../services/api/apiClient";
import {
  authSessionChangedEvent,
  authStorageKeys,
} from "../../../services/storage";

export function createMessagingSocket() {
  const apiUrl = new URL(apiBaseUrl, window.location.origin);
  const socket = io(`${apiUrl.origin}/messaging`, {
    autoConnect: false,
    auth: (callback) => {
      callback({
        token: localStorage.getItem(authStorageKeys.accessToken),
      });
    },
  });

  const reconnectWithCurrentToken = () => {
    socket.disconnect();
    socket.connect();
  };
  window.addEventListener(authSessionChangedEvent, reconnectWithCurrentToken);
  socket.connect();

  return {
    socket,
    disconnect: () => {
      window.removeEventListener(
        authSessionChangedEvent,
        reconnectWithCurrentToken,
      );
      socket.disconnect();
    },
  };
}
