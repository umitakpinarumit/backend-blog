'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Calendar, Clock, Eye, Heart, Share2, User } from 'lucide-react';
import type { Blog, User as UserType } from '@/types';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { likeBlog } from '@/lib/redux/slices/blogSlice';

interface BlogDetailProps {
  blog: Blog;
}

export function BlogDetail({ blog }: BlogDetailProps) {
  const dispatch = useAppDispatch();
  const { token } = useAppSelector((state) => state.auth);
  const author = blog.author as UserType;

  const handleLike = () => {
    if (token) {
      dispatch(likeBlog(blog._id));
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
    >
      {/* Featured Image */}
      {blog.featuredImage && (
        <div className="relative h-96 w-full">
          <Image
            src={blog.featuredImage}
            alt={blog.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      <div className="p-8">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.categories.map((cat: any, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-sm font-medium"
            >
              {typeof cat === 'string' ? cat : cat.name}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
          {blog.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 mb-8 pb-8 border-b dark:border-gray-700">
          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium">
              {author?.name?.charAt(0) || 'A'}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {author?.name || 'Anonymous'}
              </p>
              <p className="text-xs flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {format(new Date(blog.createdAt), 'dd MMMM yyyy', { locale: tr })}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {blog.readTime} dk okuma
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              {blog.views || 0} görüntülenme
            </span>
          </div>
        </div>

        {/* Content */}
        <div
          className="prose prose-lg dark:prose-invert max-w-none mb-8"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {blog.tags.map((tag: any, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
              >
                #{typeof tag === 'string' ? tag : tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 pt-8 border-t dark:border-gray-700">
          <button
            onClick={handleLike}
            disabled={!token}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors disabled:opacity-50"
          >
            <Heart className="h-5 w-5" />
            <span className="font-medium">{blog.likesCount || 0} Beğeni</span>
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
            <Share2 className="h-5 w-5" />
            <span className="font-medium">Paylaş</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

