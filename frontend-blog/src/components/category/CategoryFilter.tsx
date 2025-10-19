'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Category } from '@/types';

interface CategoryFilterProps {
  categories: Category[];
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <Link
        href="/blogs"
        className="px-4 py-2 bg-white dark:bg-gray-800 hover:bg-primary-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg border border-gray-200 dark:border-gray-700 transition-colors"
      >
        Tümü
      </Link>
      {categories.map((category, index) => (
        <motion.div
          key={category._id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
        >
          <Link
            href={`/blogs?category=${category.slug}`}
            className="px-4 py-2 bg-white dark:bg-gray-800 hover:bg-primary-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg border border-gray-200 dark:border-gray-700 transition-colors inline-flex items-center gap-2"
          >
            {category.icon && <span>{category.icon}</span>}
            {category.name}
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

