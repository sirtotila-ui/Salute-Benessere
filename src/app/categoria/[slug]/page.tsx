import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import Newsletter from "@/components/Newsletter";
import {
  categories,
  getArticlesByCategory,
  getCategoryBySlug,
  type Category,
} from "@/lib/data";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Categoria non trovata" };

  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryArticles = getArticlesByCategory(slug as Category);

  return (
    <>
      <section className="bg-gradient-to-br from-cobalt to-cobalt-dark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="text-5xl" role="img" aria-hidden="true">
            {category.icon}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            {category.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-blue-100">
            {category.description}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {categoryArticles.length > 0 ? (
            <>
              <h2 className="mb-8 font-serif text-2xl font-bold text-gray-900">
                Articoli su {category.name.toLowerCase()}
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categoryArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </>
          ) : (
            <p className="text-center text-gray-600">
              Nessun articolo disponibile in questa categoria al momento.
            </p>
          )}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
