import ArticleCard from '@/components/ArticleCard';
import Newsletter from '@/components/Newsletter';
import { articles, getFeaturedArticles } from '@/data/articles';

export default function Home() {
  const featuredArticle = getFeaturedArticles()[0];
  const otherArticles = articles.filter(article => !article.featured).slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breaking News Banner */}
      <div className="bg-red-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <span className="font-bold mr-4">BREAKING:</span>
            <span className="text-sm">Major Climate Summit Reaches Historic Agreement - World leaders pledge ambitious targets</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured Article Section */}
        {featuredArticle && (
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Featured Story</h2>
            <ArticleCard article={featuredArticle} featured={true} />
          </section>
        )}

        {/* Latest News Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Latest News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* Newsletter Signup Section */}
        <section className="mb-12">
          <Newsletter />
        </section>
      </main>
    </div>
  );
}
