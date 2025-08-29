import Link from 'next/link';
import { Article } from '@/data/articles';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

const ArticleCard = ({ article, featured = false }: ArticleCardProps) => {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  if (featured) {
    return (
      <article className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/2">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="h-48 md:h-full w-full object-cover"
            />
          </div>
          <div className="md:w-1/2 p-6">
            <div className="flex items-center mb-2">
              <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                {article.category.toUpperCase()}
              </span>
              <span className="text-gray-500 text-sm ml-3">{formattedDate}</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              <Link href={`/article/${article.id}`} className="hover:text-blue-600 transition-colors">
                {article.title}
              </Link>
            </h2>
            <p className="text-gray-600 mb-4">{article.excerpt}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <span className="text-sm text-gray-500">By {article.author}</span>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-sm text-gray-500">{article.readTime} min read</span>
              </div>
              <Link
                href={`/article/${article.id}`}
                className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                Read More →
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={article.imageUrl}
        alt={article.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex items-center mb-2">
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
            {article.category.toUpperCase()}
          </span>
          <span className="text-gray-500 text-sm ml-3">{formattedDate}</span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          <Link href={`/article/${article.id}`} className="hover:text-blue-600 transition-colors">
            {article.title}
          </Link>
        </h3>
        <p className="text-gray-600 mb-4">{article.excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-sm text-gray-500">By {article.author}</span>
            <span className="text-gray-400 mx-2">•</span>
            <span className="text-sm text-gray-500">{article.readTime} min read</span>
          </div>
          <Link
            href={`/article/${article.id}`}
            className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            Read More →
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
