'use client';

import { motion } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import type { Comment } from '@/types';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { deleteComment } from '@/lib/redux/slices/commentSlice';

interface CommentItemProps {
  comment: Comment;
}

export function CommentItem({ comment }: CommentItemProps) {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const canDelete = user && (user._id === comment.author._id || user.role === 'admin');

  const handleDelete = () => {
    if (confirm('Bu yorumu silmek istediğinizden emin misiniz?')) {
      dispatch(deleteComment(comment._id));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex gap-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg"
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        <div className="h-10 w-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium">
          {comment.author.name.charAt(0)}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-2">
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {comment.author.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {format(new Date(comment.createdAt), 'dd MMM yyyy, HH:mm', { locale: tr })}
            </p>
          </div>
          {canDelete && (
            <button
              onClick={handleDelete}
              className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="text-gray-700 dark:text-gray-300 text-sm">
          {comment.content}
        </p>
        <div className="flex items-center gap-4 mt-3">
          <button className="flex items-center gap-1 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors text-sm">
            <Heart className="h-4 w-4" />
            <span>{comment.likesCount || 0}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

