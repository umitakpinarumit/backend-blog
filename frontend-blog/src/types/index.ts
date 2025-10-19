// User Types
export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  profileImage?: string;
  bio?: string;
  token?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

// Blog Types
export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  author: User | string;
  categories: Category[] | string[];
  tags: Tag[] | string[];
  featuredImage?: string;
  status: 'draft' | 'published' | 'archived';
  views: number;
  likesCount: number;
  commentsCount: number;
  readTime: number;
  isFeatured: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBlogData {
  title: string;
  content: string;
  excerpt?: string;
  categories?: string[];
  tags?: string[];
  featuredImage?: string;
  status?: 'draft' | 'published';
}

export interface UpdateBlogData extends Partial<CreateBlogData> {}

// Comment Types
export interface Comment {
  _id: string;
  content: string;
  author: User;
  blog: string;
  parentComment?: string;
  likesCount: number;
  createdAt: string;
  updatedAt: string;
  replies?: Comment[];
}

export interface CreateCommentData {
  content: string;
  blog: string;
  parentComment?: string;
}

// Category Types
export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  color?: string;
  icon?: string;
  createdAt: string;
}

// Tag Types
export interface Tag {
  _id: string;
  name: string;
  slug: string;
  color?: string;
  createdAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  pagination?: {
    page: number;
    limit: number;
    next?: { page: number; limit: number };
    prev?: { page: number; limit: number };
  };
}

