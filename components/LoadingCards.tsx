interface LoadingCardsProps {
  label: string; // read out by screen readers, e.g. "Loading habits..."
}

// grey placeholder cards while a list loads
export default function LoadingCards({ label }: LoadingCardsProps) {
  return (
    <div role="status" className="motion-safe:animate-pulse">
      <span className="sr-only">{label}</span>
      <div className="mb-8 h-12 w-2/3 rounded-full bg-ink/10" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-48 rounded-3xl bg-ink/10" />
        ))}
      </div>
    </div>
  );
}
