import Link from "next/link";

const quizSections = [
  { href: "/quizzes/grammar-questions", label: "grammar questions" },
  { href: "/quizzes/audio-based-questions", label: "Audio Questions" },
  { href: "/quizzes/reading-questions", label: "Reading Questions" },
  { href: "/quizzes/writing-section", label: "Writing Section" },
  { href: "/quizzes/speaking-section", label: "Speaking Section" },
];

export default function QuizzesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Quizzes</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {quizSections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="rounded-2xl border border-blue-400/20 bg-blue-950/30 px-6 py-8 text-center text-lg font-semibold text-white transition-colors hover:border-blue-400/50 hover:bg-blue-900/40"
          >
            {section.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

