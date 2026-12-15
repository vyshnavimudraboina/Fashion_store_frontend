import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { categoriesAPI } from "../services/api";
export const fetchCategories = createAsyncThunk("categories/fetch", async (_, { rejectWithValue }) => {
  try { const { data } = await categoriesAPI.getAll(); return Array.isArray(data) ? data : []; }
  catch (error) { return rejectWithValue(error.response?.data?.message || error.message || "Failed to load categories"); }
});
const categorySlice = createSlice({ name: "categories", initialState: { items: [], loading: false, error: null }, reducers: {}, extraReducers: (builder) => builder
  .addCase(fetchCategories.pending, (state) => { state.loading = true; state.error = null; })
  .addCase(fetchCategories.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
  .addCase(fetchCategories.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
});
export default categorySlice.reducer;
