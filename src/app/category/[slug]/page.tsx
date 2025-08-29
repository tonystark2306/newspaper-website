import { notFound } from 'next/navigation';
import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/data/articles';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

const categoryNames: { [key: string]: string } = {
  news: 'News',
  sports: 'Sports',
  opinion: 'Opinion',
  business: 'Business',
  technology: 'Technology',
  culture: 'Culture',
};

export default function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = params;
  const categoryName = categoryNames[slug];

  if (!categoryName) {
    notFound();
  }

  const articles = getArticlesByCategory(slug);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{categoryName}</h1>
          <p className="text-lg text-gray-600">
            Latest {categoryName.toLowerCase()} articles and updates
          </p>
        </div>

        {/* Articles Grid */}
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">No articles found</h2>
            <p className="text-gray-600">
              There are no articles in the {categoryName.toLowerCase()} category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Generate static params for all categories
export async function generateStaticParams() {
  return Object.keys(categoryNames).map((slug) => ({
    slug,
  }));
}
