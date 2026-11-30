"use client";

export default function PlaceError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-xl font-semibold">This place is temporarily unavailable</h1>
      <button onClick={reset} className="mt-4 text-brand-400">Try again</button>
    </main>
  );
}
