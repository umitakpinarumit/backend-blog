import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { commentApi } from '@/lib/api/comment';
import type { Comment, CreateCommentData } from '@/types';

interface CommentState {
  comments: Comment[];
  isLoading: boolean;
  error: string | null;
}

const initialState: CommentState = {
  comments: [],
  isLoading: false,
  error: null,
};

export const fetchCommentsByBlogId = createAsyncThunk(
  'comment/fetchByBlogId',
  async (blogId: string) => {
    const response = await commentApi.getCommentsByBlogId(blogId);
    return response.data;
  }
);

export const createComment = createAsyncThunk(
  'comment/create',
  async (data: CreateCommentData) => {
    const response = await commentApi.createComment(data);
    return response.data;
  }
);

export const deleteComment = createAsyncThunk(
  'comment/delete',
  async (id: string) => {
    await commentApi.deleteComment(id);
    return id;
  }
);

const commentSlice = createSlice({
  name: 'comment',
  initialState,
  reducers: {
    clearComments: (state) => {
      state.comments = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsByBlogId.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCommentsByBlogId.fulfilled, (state, action) => {
        state.isLoading = false;
        state.comments = action.payload;
      })
      .addCase(createComment.fulfilled, (state, action) => {
        state.comments.push(action.payload);
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.comments = state.comments.filter(c => c._id !== action.payload);
      });
  },
});

export const { clearComments } = commentSlice.actions;
export default commentSlice.reducer;

