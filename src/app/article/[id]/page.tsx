import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getArticleById, articles } from '@/data/articles';

interface ArticlePageProps {
  params: {
    id: string;
  };
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticleById(params.id);

  if (!article) {
    notFound();
  }

  const relatedArticles = articles
    .filter(a => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Article Header */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="p-8">
            <div className="flex items-center mb-4">
              <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded">
                {article.category.toUpperCase()}
              </span>
              <span className="text-gray-500 text-sm ml-4">{formattedDate}</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{article.title}</h1>
            <p className="text-xl text-gray-600 mb-6">{article.excerpt}</p>
            <div className="flex items-center justify-between border-t pt-4">
              <div className="flex items-center">
                <span className="text-gray-600">By {article.author}</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-600">{article.readTime} min read</span>
              </div>
              <div className="flex space-x-4">
                <button className="text-blue-600 hover:text-blue-800 transition-colors">
                  Share
                </button>
                <button className="text-blue-600 hover:text-blue-800 transition-colors">
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="prose prose-lg max-w-none">
            {article.content.split('\\n\\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((relatedArticle) => (
                <div key={relatedArticle.id} className="border rounded-lg p-4">
                  <img
                    src={relatedArticle.imageUrl}
                    alt={relatedArticle.title}
                    className="w-full h-32 object-cover rounded mb-3"
                  />
                  <h4 className="font-semibold text-gray-900 mb-2">
                    <Link href={`/article/${relatedArticle.id}`} className="hover:text-blue-600">
                      {relatedArticle.title}
                    </Link>
                  </h4>
                  <p className="text-sm text-gray-600">{relatedArticle.excerpt.slice(0, 100)}...</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
