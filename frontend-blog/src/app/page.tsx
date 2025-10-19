'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { fetchBlogs } from '@/lib/redux/slices/blogSlice';
import { fetchCategories } from '@/lib/redux/slices/categorySlice';
import { BlogCard } from '@/components/blog/BlogCard';
import { CategoryFilter } from '@/components/category/CategoryFilter';
import { Hero } from '@/components/home/Hero';
import { SearchBar } from '@/components/search/SearchBar';
import { Loader } from '@/components/ui/Loader';

export default function Home() {
  const dispatch = useAppDispatch();
  const { blogs, isLoading } = useAppSelector((state) => state.blog);
  const { categories } = useAppSelector((state) => state.category);

  useEffect(() => {
    dispatch(fetchBlogs());
    dispatch(fetchCategories());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="mb-8">
            <CategoryFilter categories={categories} />
          </div>
        )}

        {/* Featured Blogs */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Öne Çıkan Yazılar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs
              .filter((blog) => blog.isFeatured)
              .slice(0, 3)
              .map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
          </div>
        </section>

        {/* Recent Blogs */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Son Yazılar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        </section>

        {/* Empty State */}
        {blogs.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Henüz blog yazısı yok.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

