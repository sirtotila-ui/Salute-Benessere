import Image from "next/image";
import type { Article } from "@/lib/data";
import { getCategoryName } from "@/lib/data";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const categoryName = getCategoryName(article.category);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md ${
        featured ? "md:col-span-2 md:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-gray-100 ${
          featured ? "md:w-1/2" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        />
        <span className="absolute left-3 top-3 rounded-full bg-cobalt px-3 py-1 text-xs font-semibold text-white">
          {categoryName}
        </span>
      </div>

      <div className={`flex flex-1 flex-col p-5 ${featured ? "md:w-1/2 md:justify-center md:p-8" : ""}`}>
        <div className="mb-2 flex items-center gap-3 text-xs text-gray-500">
          <time>{article.date}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readTime} di lettura</span>
        </div>

        <h3
          className={`font-serif font-bold leading-snug text-gray-900 transition-colors group-hover:text-cobalt ${
            featured ? "text-2xl" : "text-lg"
          }`}
        >
          {article.title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
          {article.excerpt}
        </p>

        <div className="mt-4 border-t border-gray-100 pt-4">
          <p className="mb-2 text-xs text-gray-400">
            Prodotto consigliato: {article.amazonProduct}
          </p>
          <a
            href={article.amazonLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-dark"
          >
            Acquista su Amazon
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
