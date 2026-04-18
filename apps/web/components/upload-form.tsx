"use client";

import { useState, useTransition } from "react";

import { getStoredToken } from "../lib/auth";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export function UploadForm() {
  const [message, setMessage] = useState("Uploads return a signed URL and queue metadata for FFmpeg processing.");
  const [isPending, startTransition] = useTransition();

  const submit = (formData: FormData) => {
    startTransition(() => {
      void (async () => {
        const token = getStoredToken();

        if (!token) {
          setMessage("Log in first so the upload request can include a real JWT.");
          return;
        }

        const payload = {
          title: formData.get("title"),
          description: formData.get("description"),
          tags: formData.get("tags"),
          kind: formData.get("kind"),
          filename: formData.get("filename"),
          mimeType: formData.get("mimeType")
        };

        try {
          const response = await fetch(`${apiUrl}/videos/upload`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(payload)
          });
          const data = await response.json();

          setMessage(
            response.ok
              ? `Upload planned for ${data.video.title}. Worker job ${data.workerJob.name} is ready.`
              : data.error ?? "Upload failed"
          );
        } catch {
          setMessage("Backend not running or upload configuration is incomplete.");
        }
      })();
    });
  };

  return (
    <form action={submit} className="grid gap-4 rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-panel">
      <input name="title" placeholder="Video title" className="rounded-2xl border border-ink/10 px-4 py-3" />
      <textarea
        name="description"
        rows={4}
        placeholder="Description"
        className="rounded-2xl border border-ink/10 px-4 py-3"
      />
      <input name="tags" placeholder="tags, comma, separated" className="rounded-2xl border border-ink/10 px-4 py-3" />
      <div className="grid gap-4 md:grid-cols-3">
        <select name="kind" className="rounded-2xl border border-ink/10 px-4 py-3">
          <option value="video">Long-form video</option>
          <option value="short">Short video</option>
        </select>
        <input name="filename" defaultValue="launch-cut.mp4" className="rounded-2xl border border-ink/10 px-4 py-3" />
        <input name="mimeType" defaultValue="video/mp4" className="rounded-2xl border border-ink/10 px-4 py-3" />
      </div>
      <button type="submit" className="rounded-2xl bg-ink px-4 py-3 font-semibold text-dune">
        {isPending ? "Preparing..." : "Create signed upload"}
      </button>
      <p className="text-sm text-ink/60">{message}</p>
    </form>
  );
}
