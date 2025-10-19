'use client';

import { useEffect } from 'react';
import { use } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { fetchBlogById, likeBlog } from '@/lib/redux/slices/blogSlice';
import { fetchCommentsByBlogId, createComment } from '@/lib/redux/slices/commentSlice';
import { Loader } from '@/components/ui/Loader';
import { BlogDetail } from '@/components/blog/BlogDetail';
import { CommentSection } from '@/components/blog/CommentSection';
import { SimilarBlogs } from '@/components/blog/SimilarBlogs';

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const dispatch = useAppDispatch();
  const { currentBlog, isLoading } = useAppSelector((state) => state.blog);
  const { comments } = useAppSelector((state) => state.comment);

  useEffect(() => {
    if (slug) {
      // Fetch blog by slug
      dispatch(fetchBlogById(slug));
    }
  }, [dispatch, slug]);

  useEffect(() => {
    if (currentBlog?._id) {
      dispatch(fetchCommentsByBlogId(currentBlog._id));
    }
  }, [dispatch, currentBlog?._id]);

  if (isLoading || !currentBlog) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <BlogDetail blog={currentBlog} />
        
        <div className="mt-12">
          <SimilarBlogs blogId={currentBlog._id} />
        </div>

        <div className="mt-12">
          <CommentSection blogId={currentBlog._id} comments={comments} />
        </div>
      </div>
    </div>
  );
}

