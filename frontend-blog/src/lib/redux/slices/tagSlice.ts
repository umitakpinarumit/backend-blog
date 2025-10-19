import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { tagApi } from '@/lib/api/tag';
import type { Tag } from '@/types';

interface TagState {
  tags: Tag[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TagState = {
  tags: [],
  isLoading: false,
  error: null,
};

export const fetchTags = createAsyncThunk(
  'tag/fetchAll',
  async () => {
    const response = await tagApi.getTags();
    return response.data;
  }
);

const tagSlice = createSlice({
  name: 'tag',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTags.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchTags.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tags = action.payload;
      })
      .addCase(fetchTags.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Failed to fetch tags';
      });
  },
});

export default tagSlice.reducer;

