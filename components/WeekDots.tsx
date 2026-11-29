interface WeekDotsProps {
  days: number; // how many days a week the habit is planned for
}

// seven dots for the week, filled for each planned day
export default function WeekDots({ days }: WeekDotsProps) {
  return (
    <span role="img" aria-label={`Goal: ${days} of 7 days a week`} className="inline-flex items-center gap-1.5">
      {Array.from({ length: 7 }, (_, i) => (
        <span
          key={i}
          className={`size-2.5 rounded-full border-2 border-ink ${i < days ? "bg-ink" : "opacity-35"}`}
        />
      ))}
    </span>
  );
}
