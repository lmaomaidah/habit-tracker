import Link from "next/link";

interface ChallengeCardProps {
  challenge: { id: string; title: string; description: string; durationDays: number; participants: number };
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  return (
    <Link
      href={`/challenges/${challenge.id}`}
      className="flex flex-col justify-between gap-6 rounded-3xl bg-surface p-5 motion-safe:transition-transform motion-safe:hover:-rotate-1"
    >
      <div>
        <h2 className="mb-2 text-xl font-bold leading-tight">{challenge.title}</h2>
        <p className="text-ink/80">{challenge.description}</p>
      </div>
      <p className="flex justify-between gap-3 text-sm font-medium">
        <span>{challenge.durationDays} days</span>
        <span>{challenge.participants} joined</span>
      </p>
    </Link>
  );
}
