import ArticleCard from "@/components/ArticleCard";
import { articles } from "@/lib/data";

export default function ArticlesGrid() {
  const [featured, ...rest] = articles;

  return (
    <section id="articoli" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-cobalt">
              In evidenza
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-gray-900 sm:text-4xl">
              Ultimi articoli
            </h2>
            <p className="mt-2 max-w-xl text-gray-600">
              Approfondimenti basati su evidenze scientifiche per il tuo benessere quotidiano.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ArticleCard article={featured} featured />
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
