import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CuisineDto, FetchCuisinesData } from '../../services/api/fetchCuisines/types';
import { fetchCuisines } from '../../services/api/fetchCuisines';

export interface CuisineState {
  byId: Record<string, CuisineDto>;
  allIds: string[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CuisineState = {
  byId: {},
  allIds: [],
  status: 'idle',
  error: null,
};

export const fetchCuisinesThunk = createAsyncThunk(
  'cuisines/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchCuisines();
      return data as FetchCuisinesData;
    } catch (err: any) {
      return rejectWithValue(err?.message || 'Failed to load cuisines');
    }
  }
);

const slice = createSlice({
  name: 'cuisines',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCuisinesThunk.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCuisinesThunk.fulfilled, (state, action: PayloadAction<FetchCuisinesData>) => {
        state.status = 'succeeded';
        state.byId = {};
        state.allIds = [];
        for (const c of action.payload) {
          state.byId[c.id] = c;
          state.allIds.push(c.id);
        }
      })
      .addCase(fetchCuisinesThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = (action.payload as string) || 'Failed to load cuisines';
      });
  },
});

export const reducer = slice.reducer;
export const actions = slice.actions;
