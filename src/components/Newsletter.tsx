"use client";

import { FormEvent, useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  return (
    <section id="newsletter" className="bg-cobalt py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">
            Resta aggiornato
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
            Iscriviti alla Newsletter
          </h2>
          <p className="mt-3 text-blue-100">
            Ricevi ogni settimana i migliori articoli su salute e benessere direttamente
            nella tua casella email. Niente spam, solo contenuti di qualità.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="La tua email"
              aria-label="Indirizzo email"
              className="flex-1 rounded-full border-0 px-6 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-cobalt transition-colors hover:bg-blue-50"
            >
              Iscriviti
            </button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-sm text-green-300">
              Grazie! Ti abbiamo iscritto alla newsletter.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-red-300">
              Inserisci un indirizzo email valido.
            </p>
          )}

          <p className="mt-4 text-xs text-blue-200">
            Iscrivendoti accetti di ricevere comunicazioni da Salute Benessere. Puoi
            disiscriverti in qualsiasi momento.
          </p>
        </div>
      </div>
    </section>
  );
}
