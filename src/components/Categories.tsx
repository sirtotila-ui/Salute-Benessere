import Link from "next/link";
import { categories } from "@/lib/data";

export default function Categories() {
  return (
    <section id="categorie" className="bg-cobalt-muted/40 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-cobalt">
            Esplora
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
            Categorie
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-gray-600">
            Scegli l&apos;area che ti interessa e scopri articoli dedicati al tuo benessere.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categoria/${category.slug}`}
              className="group rounded-xl border border-white bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-cobalt/20 hover:shadow-md"
            >
              <span className="text-4xl" role="img" aria-hidden="true">
                {category.icon}
              </span>
              <h3 className="mt-4 font-serif text-xl font-bold text-gray-900 transition-colors group-hover:text-cobalt">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {category.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cobalt">
                Scopri di più
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
