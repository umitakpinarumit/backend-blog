import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { blogApi } from '@/lib/api/blog';
import type { Blog, CreateBlogData, UpdateBlogData } from '@/types';

interface BlogState {
  blogs: Blog[];
  currentBlog: Blog | null;
  total: number;
  page: number;
  limit: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: BlogState = {
  blogs: [],
  currentBlog: null,
  total: 0,
  page: 1,
  limit: 10,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchBlogs = createAsyncThunk(
  'blog/fetchBlogs',
  async (params?: { page?: number; limit?: number; search?: string; category?: string; tag?: string }) => {
    const response = await blogApi.getBlogs(params);
    return response.data;
  }
);

export const fetchBlogById = createAsyncThunk(
  'blog/fetchBlogById',
  async (id: string) => {
    const response = await blogApi.getBlogById(id);
    return response.data;
  }
);

export const createBlog = createAsyncThunk(
  'blog/createBlog',
  async (data: CreateBlogData) => {
    const response = await blogApi.createBlog(data);
    return response.data;
  }
);

export const updateBlog = createAsyncThunk(
  'blog/updateBlog',
  async ({ id, data }: { id: string; data: UpdateBlogData }) => {
    const response = await blogApi.updateBlog(id, data);
    return response.data;
  }
);

export const deleteBlog = createAsyncThunk(
  'blog/deleteBlog',
  async (id: string) => {
    await blogApi.deleteBlog(id);
    return id;
  }
);

export const likeBlog = createAsyncThunk(
  'blog/likeBlog',
  async (id: string) => {
    const response = await blogApi.likeBlog(id);
    return { id, ...response.data };
  }
);

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    clearCurrentBlog: (state) => {
      state.currentBlog = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch blogs
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogs = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.pagination?.page || 1;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch blogs';
      });

    // Fetch blog by ID
    builder
      .addCase(fetchBlogById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBlogById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBlog = action.payload;
      })
      .addCase(fetchBlogById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch blog';
      });

    // Create blog
    builder
      .addCase(createBlog.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogs.unshift(action.payload);
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to create blog';
      });

    // Update blog
    builder.addCase(updateBlog.fulfilled, (state, action) => {
      const index = state.blogs.findIndex(blog => blog._id === action.payload._id);
      if (index !== -1) {
        state.blogs[index] = action.payload;
      }
      if (state.currentBlog?._id === action.payload._id) {
        state.currentBlog = action.payload;
      }
    });

    // Delete blog
    builder.addCase(deleteBlog.fulfilled, (state, action) => {
      state.blogs = state.blogs.filter(blog => blog._id !== action.payload);
    });

    // Like blog
    builder.addCase(likeBlog.fulfilled, (state, action) => {
      const index = state.blogs.findIndex(blog => blog._id === action.payload.id);
      if (index !== -1) {
        state.blogs[index].likesCount = action.payload.likesCount;
      }
    });
  },
});

export const { clearCurrentBlog, clearError } = blogSlice.actions;
export default blogSlice.reducer;

