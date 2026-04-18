"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

import { getNotifications } from "../lib/api";
import { decodeToken, getStoredToken } from "../lib/auth";

interface TrayNotification {
  id: string;
  title: string;
  body: string;
}

const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:4000";

export function NotificationTray() {
  const [notifications, setNotifications] = useState<TrayNotification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getStoredToken();
    const session = decodeToken(token);

    if (!token || !session) {
      setError("Log in to load notifications.");
      setIsLoading(false);
      return;
    }

    let isActive = true;
    const socket = io(socketUrl);
    socket.emit("notifications:join", session.sub);
    socket.on("notification:new", (payload: TrayNotification) => {
      if (isActive) {
        setNotifications((current) => [payload, ...current].slice(0, 3));
      }
    });

    void (async () => {
      const result = await getNotifications(token);

      if (!isActive) {
        return;
      }

      setNotifications(result.data);
      setError(result.error);
      setIsLoading(false);
    })();

    return () => {
      isActive = false;
      socket.disconnect();
    };
  }, []);

  return (
    <div className="rounded-[2rem] border border-white/40 bg-white/85 p-6 shadow-panel">
      <p className="text-sm uppercase tracking-[0.2em] text-ink/45">Notifications</p>
      {isLoading ? <p className="mt-4 text-sm text-ink/60">Loading notifications...</p> : null}
      {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}
      {!isLoading && notifications.length === 0 && !error ? (
        <p className="mt-4 text-sm text-ink/60">No data</p>
      ) : (
        <div className="mt-4 space-y-3">
          {notifications.map((notification) => (
            <div key={notification.id} className="rounded-[1.5rem] bg-ink/5 p-4">
              <p className="font-semibold text-ink">{notification.title}</p>
              <p className="mt-1 text-sm text-ink/60">{notification.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
