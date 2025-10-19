'use client';

import { useEffect, useState } from 'use';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { fetchBlogs } from '@/lib/redux/slices/blogSlice';
import { fetchCategories } from '@/lib/redux/slices/categorySlice';
import { BlogCard } from '@/components/blog/BlogCard';
import { CategoryFilter } from '@/components/category/CategoryFilter';
import { SearchBar } from '@/components/search/SearchBar';
import { Loader } from '@/components/ui/Loader';
import { useSearchParams } from 'next/navigation';

export default function BlogsPage() {
  const dispatch = useAppDispatch();
  const { blogs, isLoading, total } = useAppSelector((state) => state.blog);
  const { categories } = useAppSelector((state) => state.category);
  const searchParams = useSearchParams();
  const [page, setPage] = useState(1);

  const category = searchParams.get('category');
  const tag = searchParams.get('tag');

  useEffect(() => {
    dispatch(fetchBlogs({ page, category: category || undefined, tag: tag || undefined }));
    dispatch(fetchCategories());
  }, [dispatch, page, category, tag]);

  if (isLoading && page === 1) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Blog Yazıları
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {total} yazı bulundu
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="mb-12">
            <CategoryFilter categories={categories} />
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>

        {/* Empty State */}
        {blogs.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Henüz blog yazısı yok.
            </p>
          </div>
        )}

        {/* Load More */}
        {blogs.length < total && (
          <div className="text-center mt-12">
            <button
              onClick={() => setPage(page + 1)}
              disabled={isLoading}
              className="px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            >
              {isLoading ? 'Yükleniyor...' : 'Daha Fazla Yükle'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

