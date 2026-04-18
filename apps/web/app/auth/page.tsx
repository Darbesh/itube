import { AuthPanel } from "../../components/auth-panel";

export default function AuthPage() {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <section className="rounded-[2rem] border border-white/40 bg-ink p-8 text-dune shadow-panel">
        <p className="text-sm uppercase tracking-[0.28em] text-dune/50">Identity layer</p>
        <h1 className="mt-4 text-5xl">JWT sessions with a Google OAuth path for one-tap creator onboarding.</h1>
        <p className="mt-6 text-lg text-dune/70">
          The backend exposes signup, login, and Google token verification endpoints. This page gives you a
          quick working shell to exercise them.
        </p>
      </section>
      <AuthPanel />
    </div>
  );
}
