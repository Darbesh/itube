import { UploadForm } from "../../components/upload-form";

export default function UploadPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-panel">
        <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Upload pipeline</p>
        <h1 className="mt-3 text-5xl text-ink">Metadata capture, signed storage uploads, FFmpeg workers, HLS output.</h1>
        <div className="mt-6 space-y-4 text-ink/65">
          <p>1. Creator submits metadata.</p>
          <p>2. API returns a signed S3/R2 upload URL.</p>
          <p>3. BullMQ schedules transcoding and thumbnail jobs.</p>
          <p>4. HLS manifests and metadata are published back to the feed.</p>
        </div>
      </section>
      <UploadForm />
    </div>
  );
}
