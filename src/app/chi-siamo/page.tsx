import type { Metadata } from "next";
import Link from "next/link";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
  title: "Chi siamo",
  description:
    "Scopri chi siamo: la redazione di Salute Benessere, testata giornalistica dedicata alla salute e al benessere.",
};

const team = [
  {
    name: "Dott.ssa Elena Marchetti",
    role: "Direttrice e nutrizionista",
    bio: "Biologa nutrizionista con oltre 15 anni di esperienza in consulenza clinica e divulgazione scientifica.",
  },
  {
    name: "Dr. Marco Bianchi",
    role: "Redattore capo — Medicina del sonno",
    bio: "Medico specializzato in medicina del sonno, autore di numerosi articoli su igiene del riposo.",
  },
  {
    name: "Dott.ssa Sara Fontana",
    role: "Psicologa e redattrice",
    bio: "Psicologa clinica specializzata in mindfulness e gestione dello stress quotidiano.",
  },
  {
    name: "Ing. Luca Rossi",
    role: "Personal trainer e redattore fitness",
    bio: "Istruttore certificato ISSA con esperienza in allenamento funzionale e riabilitazione motoria.",
  },
];

export default function ChiSiamoPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-cobalt to-cobalt-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            La nostra missione
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">Chi siamo</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            Salute Benessere nasce con l&apos;obiettivo di offrire informazioni chiare,
            verificate e accessibili su tutto ciò che riguarda il benessere della persona.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl">
                Una testata seria sulla salute
              </h2>
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Fondata nel 2020, Salute Benessere è diventata un punto di riferimento per
                  migliaia di lettori che cercano contenuti affidabili su alimentazione,
                  sonno, salute mentale e attività fisica.
                </p>
                <p>
                  Ogni articolo viene redatto o revisionato da professionisti del settore
                  sanitario e segue rigorosi standard editoriali. Non pubblichiamo
                  informazioni non verificate e citiamo sempre le fonti scientifiche quando
                  possibile.
                </p>
                <p>
                  Il nostro slogan —{" "}
                  <em className="text-cobalt not-italic font-medium">
                    &ldquo;Tutto ciò di cui hai bisogno per stare bene&rdquo;
                  </em>{" "}
                  — riflette il nostro impegno quotidiano: accompagnarti verso scelte più
                  consapevoli per la tua salute.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-cobalt-muted bg-cobalt-muted/30 p-8">
              <h3 className="font-serif text-xl font-bold text-cobalt">I nostri valori</h3>
              <ul className="mt-6 space-y-4">
                {[
                  {
                    title: "Affidabilità",
                    text: "Contenuti basati su evidenze scientifiche e revisionati da esperti.",
                  },
                  {
                    title: "Chiarezza",
                    text: "Linguaggio accessibile senza sacrificare la precisione medica.",
                  },
                  {
                    title: "Indipendenza",
                    text: "Editorialità autonoma, con trasparenza sui link affiliati.",
                  },
                  {
                    title: "Completezza",
                    text: "Quattro pilastri del benessere: corpo, mente, riposo e nutrizione.",
                  },
                ].map((value) => (
                  <li key={value.title} className="flex gap-3">
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cobalt text-xs font-bold text-white">
                      ✓
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">{value.title}</p>
                      <p className="text-sm text-gray-600">{value.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl font-bold text-gray-900">La redazione</h2>
            <p className="mt-2 text-gray-600">
              Professionisti appassionati di salute e divulgazione scientifica.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cobalt text-xl font-bold text-white">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm font-medium text-cobalt">{member.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <h2 className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl">
            Vuoi saperne di più?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Esplora i nostri articoli o iscriviti alla newsletter per restare aggiornato
            sulle ultime pubblicazioni.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/#articoli"
              className="rounded-full bg-cobalt px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
            >
              Leggi gli articoli
            </Link>
            <Link
              href="/#newsletter"
              className="rounded-full border border-cobalt px-8 py-3 text-sm font-semibold text-cobalt transition-colors hover:bg-cobalt-muted"
            >
              Iscriviti alla newsletter
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
