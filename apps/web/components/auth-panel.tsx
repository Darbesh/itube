"use client";

import { useState, useTransition } from "react";

import { setStoredToken } from "../lib/auth";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export function AuthPanel() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("Sign in to store a JWT for dashboard, notifications, and uploads.");
  const [isPending, startTransition] = useTransition();

  const submit = (formData: FormData) => {
    startTransition(() => {
      void (async () => {
        const payload = {
          email: formData.get("email"),
          password: formData.get("password"),
          ...(mode === "signup"
            ? {
                name: formData.get("name"),
                handle: formData.get("handle")
              }
            : {})
        };
        const path = mode === "login" ? "/auth/login" : "/auth/signup";

        try {
          const response = await fetch(`${apiUrl}${path}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
          });
          const data = await response.json();

          if (response.ok && typeof data.token === "string") {
            setStoredToken(data.token);
            setMessage(`Authenticated as ${data.user.name}. Token saved for API requests.`);
            return;
          }

          setMessage(data.error ?? "Authentication failed");
        } catch {
          setMessage("API unreachable. Start the backend on http://localhost:4000.");
        }
      })();
    });
  };

  return (
    <div className="rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-panel">
      <div className="flex gap-2">
        {(["login", "signup"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              item === mode ? "bg-ink text-dune" : "bg-ink/5 text-ink/70"
            }`}
          >
            {item === "login" ? "Login" : "Sign up"}
          </button>
        ))}
      </div>

      <form action={submit} className="mt-8 grid gap-4">
        {mode === "signup" ? (
          <>
            <input name="name" placeholder="Name" className="rounded-2xl border border-ink/10 px-4 py-3" />
            <input
              name="handle"
              placeholder="Handle"
              className="rounded-2xl border border-ink/10 px-4 py-3"
            />
          </>
        ) : null}
        <input name="email" placeholder="Email" className="rounded-2xl border border-ink/10 px-4 py-3" />
        <input
          name="password"
          type="password"
          placeholder="Password"
          className="rounded-2xl border border-ink/10 px-4 py-3"
        />
        <button
          type="submit"
          className="rounded-2xl bg-ember px-4 py-3 font-semibold text-white transition hover:opacity-90"
        >
          {isPending ? "Working..." : mode === "login" ? "Login with JWT" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/60">{message}</p>
    </div>
  );
}
