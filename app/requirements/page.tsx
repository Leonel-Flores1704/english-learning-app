export default function RequirementsPage() {
  const cardStyle = {
    background:
      "linear-gradient(145deg, rgba(30,58,120,0.4) 0%, rgba(15,23,42,0.6) 100%)",
    border: "1px solid rgba(59,130,246,0.2)",
  };

  const sectionTitle = "text-xl font-semibold mb-2";
  const list = "text-sm text-zinc-300 space-y-1";

  return (
    <div className="max-w-6xl mx-auto px-6 sm:px-10 py-12">
        <header className="mb-10">
          <p className="text-blue-400 text-sm font-medium tracking-widest uppercase mb-3">
            Documento
          </p>
          <h1 className="text-4xl font-bold mb-3">
            Requerimientos de Software — App de Aprendizaje de Inglés
          </h1>
          <p className="text-zinc-400 max-w-3xl">
            Base inicial para definir interfaces y funcionalidades. La parte de IA se deja pendiente
            por el momento.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-2xl p-6" style={cardStyle}>
            <h2 className={sectionTitle}>1) Requisitos Funcionales Esenciales</h2>
            <ul className={list}>
              <li>
                • <span className="font-medium">Contenido y vocabulario:</span> gestión de verbos,
                phrasal verbs y textos para práctica.
              </li>
              <li>
                • <span className="font-medium">Niveles:</span> todo el contenido categorizado por
                nivel CEFR (A1 a C2).
              </li>
              <li>
                • <span className="font-medium">Recursos adicionales:</span> inclusión y reproducción
                de audios.
              </li>
              <li>
                • <span className="font-medium">Evaluación:</span> mini-exámenes y quizzes/cuestiones
                de práctica.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl p-6" style={cardStyle}>
            <h2 className={sectionTitle}>2) Funcionalidad de IA (pendiente)</h2>
            <ul className={list}>
              <li>• Análisis de comprensión de respuestas sobre textos.</li>
              <li>• Generación de opciones incorrectas para ejercicios.</li>
              <li>• Asistencia en vocabulario: proponer ejemplo de uso cuando falte.</li>
            </ul>
            <p className="text-xs text-zinc-500 mt-3">
              Nota: se implementará más adelante; por ahora se trabajará con contenido manual.
            </p>
          </section>

          <section className="rounded-2xl p-6" style={cardStyle}>
            <h2 className={sectionTitle}>3) Contenido y Gestión</h2>
            <ul className={list}>
              <li>
                • <span className="font-medium">Ejercicios propuestos:</span> completar la frase y
                encontrar el error.
              </li>
              <li>
                • <span className="font-medium">Contenido manual:</span> frases y respuestas correctas
                guardadas por el creador.
              </li>
              <li>
                • <span className="font-medium">Vocabulario personalizable:</span> el usuario añade
                términos y significado.
              </li>
              <li>
                • <span className="font-medium">Imágenes:</span> soporte de imágenes de muestra para
                identificar vocabulario (imagen de referencia).
              </li>
              <li>
                • <span className="font-medium">Clasificación:</span> sustantivo, verbo (y
                conjugaciones), adjetivos, etc.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl p-6" style={cardStyle}>
            <h2 className={sectionTitle}>4) Contenido Gramatical (A1 a C2)</h2>
            <ul className={list}>
              <li>• Phrasal verbs: intransitivos inseparables, transitivos inseparables, transitivos separables.</li>
              <li>
                • Tiempos verbales: Present Simple, Present Continuous, Past Simple, Future (Will),
                Future (Going To), Present Perfect, Past Perfect, Present Perfect Continuous, Past
                Continuous, Future Continuous, Future Perfect.
              </li>
              <li>
                • Estructuras centrales: Verb to be, preposiciones (varios tipos), quantifiers,
                tipos de sustantivos, adjetivos (comparativos y superlativos), There is/are, modal
                verbs, to vs for, used to, cláusulas relativas, conditionals, gerunds/infinitives,
                so/such/enough/too.
              </li>
              <li>
                • Avanzado C1–C2: passive voice (todos los tiempos), reported speech, conditionals
                mixtos, wish/if only, linkers formales, inversión, cleft sentences, subjunctive mood,
                participial clauses, ellipsis/sustitución, idioms/collocations, formal vs informal grammar.
              </li>
            </ul>
          </section>
        </div>

        <section className="rounded-2xl p-6 mt-6" style={cardStyle}>
          <h2 className={sectionTitle}>4.5) Reglas adicionales de conectores</h2>
          <ul className={list}>
            <li>
              • <span className="font-medium">Once / When / After / Before:</span> la cláusula con el
              conector va en presente (ej. “Once they move”), y la otra parte puede ir en futuro (ej.
              “they will celebrate”).
            </li>
            <li>
              • <span className="font-medium">In order to:</span> in order + to + verbo base.
            </li>
            <li>
              • <span className="font-medium">While:</span> usar como conjunción para conectar dos
              acciones simultáneas.
            </li>
            <li>
              • <span className="font-medium">Meanwhile:</span> usar al principio de una oración nueva
              o después de un punto y coma.
            </li>
          </ul>
        </section>
    </div>
  );
}
