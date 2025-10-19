'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { blogApi } from '@/lib/api/blog';
import { BlogCard } from './BlogCard';
import type { Blog } from '@/types';

interface SimilarBlogsProps {
  blogId: string;
}

export function SimilarBlogs({ blogId }: SimilarBlogsProps) {
  const [similarBlogs, setSimilarBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSimilar = async () => {
      try {
        const response = await blogApi.getSimilarBlogs(blogId);
        setSimilarBlogs(response.data.data);
      } catch (error) {
        console.error('Failed to fetch similar blogs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSimilar();
  }, [blogId]);

  if (isLoading || similarBlogs.length === 0) {
    return null;
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Benzer Yazılar
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {similarBlogs.slice(0, 3).map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>
    </motion.section>
  );
}

