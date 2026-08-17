import { notFound } from "next/navigation";
import Link from "next/link";
import { BookOpen, CheckCircle2, KeyRound, Lightbulb, ListChecks, ArrowLeft } from "lucide-react";

import { GRAMMAR_TOPICS, LEVEL_COLORS } from "@/lib/grammar/topics";
import { getGrammarDetail } from "@/lib/grammar/details";

export default async function GrammarTopicPage({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const { topicId } = await params;
  const topic = GRAMMAR_TOPICS.find((t) => t.id === topicId);
  if (!topic) notFound();

  const detail = getGrammarDetail(topic);
  const levelColor = LEVEL_COLORS[topic.level];

  const pageBg = {
    background:
      "radial-gradient(1200px circle at 30% 0%, rgba(37,99,235,0.18), rgba(2,8,24,0.92) 55%, rgba(2,8,24,0.96) 100%)",
  } as const;

  const cardStyle = {
    background: "linear-gradient(145deg, rgba(15,23,42,0.55) 0%, rgba(13,27,62,0.78) 100%)",
    border: "1px solid rgba(59,130,246,0.18)",
  } as const;

  const sectionIcon = (key?: string) => {
    if (key === "uses") return <CheckCircle2 className="text-sky-300" size={22} />;
    if (key === "keywords") return <KeyRound className="text-violet-300" size={22} />;
    if (key === "rules") return <ListChecks className="text-amber-300" size={22} />;
    return <Lightbulb className="text-sky-300" size={22} />;
  };

  const formIcon = (tone: "positive" | "negative" | "question") => {
    if (tone === "positive") return <span className="text-emerald-300 font-bold">✓</span>;
    if (tone === "negative") return <span className="text-rose-300 font-bold">X</span>;
    return <span className="text-sky-300 font-bold">?</span>;
  };

  const formBoxStyle = (tone: "positive" | "negative" | "question") => {
    if (tone === "positive") return { background: "rgba(34,197,94,0.10)", border: "1px solid rgba(34,197,94,0.14)" };
    if (tone === "negative") return { background: "rgba(168,85,247,0.10)", border: "1px solid rgba(168,85,247,0.16)" };
    return { background: "rgba(59,130,246,0.10)", border: "1px solid rgba(59,130,246,0.14)" };
  };

  const titleIcon = detail.icon === "book" ? (
    <BookOpen className="text-sky-300" size={40} />
  ) : (
    <BookOpen className="text-sky-300" size={40} />
  );

  return (
    <div style={pageBg}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-start gap-4">
            {titleIcon}
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{topic.title}</h1>
              {detail.subtitle ? (
                <p className="text-zinc-400 mt-2 text-lg">{detail.subtitle}</p>
              ) : null}
              <Link
                href="/grammar"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white mt-4"
              >
                <ArrowLeft size={16} /> Volver a Gramática
              </Link>
            </div>
          </div>

          <span
            className="text-sm px-4 py-2 rounded-full font-semibold shrink-0"
            style={{
              background: `${levelColor}18`,
              color: levelColor,
              border: `1px solid ${levelColor}66`,
            }}
          >
            {topic.level}
          </span>
        </div>

        <div className="space-y-6 pb-10">
          {detail.sections.map((section, idx) => {
            if (section.kind === "forms") {
              return (
                <section key={`${section.kind}-${idx}`} className="rounded-3xl p-7" style={cardStyle}>
                  <h2 className="text-2xl font-bold mb-6">{section.title}</h2>
                  <div className="space-y-5">
                    {section.items.map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center gap-3 mb-3 text-zinc-200/90">
                          {formIcon(item.tone)}
                          <p className="text-lg font-semibold text-zinc-200/80">{item.label}</p>
                        </div>
                        <div className="rounded-2xl px-5 py-4 text-zinc-100" style={formBoxStyle(item.tone)}>
                          {item.content}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (section.kind === "examples") {
              return (
                <section key={`${section.kind}-${idx}`} className="rounded-3xl p-7" style={cardStyle}>
                  <div className="flex items-center gap-3 mb-6">
                    <Lightbulb className="text-amber-300" size={22} />
                    <h2 className="text-2xl font-bold">{section.title}</h2>
                  </div>
                  <div className="space-y-4">
                    {section.items.length ? (
                      section.items.map((ex, i) => (
                        <div
                          key={`${ex}-${i}`}
                          className="rounded-2xl px-5 py-4 italic text-zinc-100"
                          style={{
                            background: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.05)",
                            borderLeft: "4px solid rgba(234,179,8,0.85)",
                          }}
                        >
                          {ex}
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl px-5 py-4 text-zinc-500" style={{ background: "rgba(255,255,255,0.04)" }}>
                        Aún no hay ejemplos para este tema.
                      </div>
                    )}
                  </div>
                </section>
              );
            }

            if (section.kind === "bullets") {
              const iconNode = section.icon ? sectionIcon(section.icon) : sectionIcon();

              return (
                <section key={`${section.kind}-${idx}`} className="rounded-3xl p-7" style={cardStyle}>
                  <div className="flex items-center gap-3 mb-5">
                    {iconNode}
                    <h2 className="text-2xl font-bold">{section.title}</h2>
                  </div>

                  {section.hint ? <p className="text-zinc-400 mb-5">{section.hint}</p> : null}

                  {section.variant === "tags" ? (
                    <div className="flex flex-wrap gap-3">
                      {section.items.map((t) => (
                        <span
                          key={t}
                          className="px-4 py-2 rounded-full text-sm"
                          style={{
                            background: "rgba(139,92,246,0.12)",
                            border: "1px solid rgba(139,92,246,0.35)",
                            color: "#c4b5fd",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : section.variant === "numbered" ? (
                    <div className="space-y-4">
                      {section.items.map((t, i) => (
                        <div
                          key={`${t}-${i}`}
                          className="rounded-2xl px-5 py-4 text-zinc-200 flex items-start gap-4"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.04)" }}
                        >
                          <span className="text-sky-300 font-bold w-7">{i + 1}.</span>
                          <span className="text-zinc-300">{t}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-4 text-zinc-300">
                      {section.items.map((t) => (
                        <li key={t} className="flex items-start gap-3">
                          <span className="text-sky-300 mt-2">•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            }

            return null;
          })}
        </div>
      </div>
    </div>
  );
}
