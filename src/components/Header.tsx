import Link from "next/link";
import { categories } from "@/lib/data";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-cobalt-muted bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cobalt text-lg font-bold text-white">
            SB
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-cobalt">
              Salute Benessere
            </span>
            <p className="hidden text-xs text-gray-500 sm:block">
              Tutto ciò di cui hai bisogno per stare bene
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/#articoli"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-cobalt"
          >
            Articoli
          </Link>
          <Link
            href="/#categorie"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-cobalt"
          >
            Categorie
          </Link>
          <Link
            href="/chi-siamo"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-cobalt"
          >
            Chi siamo
          </Link>
          <Link
            href="/#newsletter"
            className="rounded-full bg-cobalt px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-cobalt-dark"
          >
            Newsletter
          </Link>
        </nav>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-lg border border-cobalt-muted p-2 text-cobalt">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </summary>
          <nav className="absolute right-0 mt-2 w-56 rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
            <Link
              href="/#articoli"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-cobalt-muted hover:text-cobalt"
            >
              Articoli
            </Link>
            <Link
              href="/#categorie"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-cobalt-muted hover:text-cobalt"
            >
              Categorie
            </Link>
            <Link
              href="/chi-siamo"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-cobalt-muted hover:text-cobalt"
            >
              Chi siamo
            </Link>
            <Link
              href="/#newsletter"
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-cobalt-muted hover:text-cobalt"
            >
              Newsletter
            </Link>
            <div className="my-2 border-t border-gray-100" />
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                className="block px-4 py-2 text-sm text-gray-600 hover:bg-cobalt-muted hover:text-cobalt"
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        </details>
      </div>

      <div className="hidden border-t border-cobalt-muted bg-cobalt-muted/50 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-8 px-6 py-2">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categoria/${cat.slug}`}
              className="text-xs font-semibold uppercase tracking-wider text-cobalt transition-colors hover:text-cobalt-dark"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
