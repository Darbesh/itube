export default function Loading() {
  return (
    <div className="rounded-[2rem] border border-white/40 bg-white/85 p-8 shadow-panel">
      <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Loading</p>
      <h1 className="mt-3 text-3xl text-ink">Fetching data from the API...</h1>
    </div>
  );
}
