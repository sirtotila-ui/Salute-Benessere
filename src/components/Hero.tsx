import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cobalt via-cobalt to-cobalt-dark text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            Testata giornalistica sulla salute
          </div>

          <div className="mb-6 flex justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-3xl font-bold text-cobalt shadow-lg">
              SB
            </div>
          </div>

          <h1 className="font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Salute Benessere
          </h1>

          <p className="mt-4 text-lg text-blue-100 sm:text-xl">
            Tutto ciò di cui hai bisogno per stare bene
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-blue-50/90 sm:text-lg">
            Benvenuto su Salute Benessere — la tua fonte affidabile di informazioni su
            alimentazione, sonno, salute mentale e fitness, curata da esperti del settore.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/#articoli"
              className="w-full rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-cobalt transition-colors hover:bg-blue-50 sm:w-auto"
            >
              Leggi gli articoli
            </Link>
            <Link
              href="/#newsletter"
              className="w-full rounded-full border border-white/40 px-8 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Iscriviti alla newsletter
            </Link>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-white/5">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
          {[
            { value: "500+", label: "Articoli pubblicati" },
            { value: "50K+", label: "Lettori mensili" },
            { value: "4", label: "Aree tematiche" },
            { value: "100%", label: "Contenuti verificati" },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-6 text-center">
              <p className="font-serif text-2xl font-bold sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs text-blue-200 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
