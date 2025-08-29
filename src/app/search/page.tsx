'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ArticleCard from '@/components/ArticleCard';
import SearchBar from '@/components/SearchBar';
import { searchArticles } from '@/data/articles';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const results = query ? searchArticles(query) : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Search</h1>
          <div className="max-w-2xl">
            <SearchBar />
          </div>
        </div>

        {/* Search Results */}
        {query && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              {results.length > 0 
                ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`
                : `No results found for "${query}"`
              }
            </h2>
            
            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {results.map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            ) : query && (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">
                  Try searching with different keywords or browse our categories.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Search Tips */}
        {!query && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Search Tips</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Use specific keywords related to the topic you're looking for</li>
              <li>• Try searching for author names or article categories</li>
              <li>• Use broader terms if you don't find what you're looking for</li>
              <li>• Browse our categories: News, Sports, Business, Technology, Culture, and Opinion</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading search results...</p>
      </div>
    </div>}>
      <SearchResults />
    </Suspense>
  );
}
