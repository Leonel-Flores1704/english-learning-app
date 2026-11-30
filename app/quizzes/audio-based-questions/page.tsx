import Link from "next/link";

export default function AudioBasedQuestionsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-8">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold">Audio-based questions</h1>
      </header>
      <div className="text-center">
        <Link
          href="/quizzes"
          className="text-sm font-semibold text-blue-300 transition-colors hover:text-blue-200"
        >
          Volver a Quizzes
        </Link>
      </div>
    </div>
  );
}
