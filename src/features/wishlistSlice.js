import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { wishlistAPI } from "../services/api";
const message = (error, fallback) => error.response?.data?.message || error.message || fallback;
const normalize = (row) => ({ ...(row.product || {}), ...row, id: row.productId ?? row.product?.id ?? row.id, recordId: row.id });
export const fetchWishlist = createAsyncThunk("wishlist/fetch", async (userEmail, { rejectWithValue }) => {
  try { if (!userEmail) return []; const { data } = await wishlistAPI.getByUser(userEmail); return (Array.isArray(data) ? data : []).map(normalize); }
  catch (error) { return rejectWithValue(message(error, "Could not load wishlist")); }
});
export const addWishlist = createAsyncThunk("wishlist/add", async ({ product, userEmail }, { rejectWithValue }) => {
  try {
    if (!userEmail) throw new Error("Please log in to save wishlist items.");
    const { data } = await wishlistAPI.getByUser(userEmail);
    const existing = data.find((row) => String(row.productId) === String(product.id));
    if (existing) return normalize(existing);
    const created = await wishlistAPI.add({ userEmail, productId: product.id, product });
    return normalize(created.data);
  } catch (error) { return rejectWithValue(message(error, "Could not save wishlist item")); }
});
export const removeWishlist = createAsyncThunk("wishlist/remove", async ({ id, userEmail }, { rejectWithValue }) => {
  try { const { data } = await wishlistAPI.getByUser(userEmail); const row = data.find((item) => String(item.productId) === String(id)); if (row) await wishlistAPI.remove(row.id); return id; }
  catch (error) { return rejectWithValue(message(error, "Could not remove wishlist item")); }
});
const wishlistSlice = createSlice({
  name: "wishlist", initialState: [], reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchWishlist.fulfilled, (_, action) => action.payload)
    .addCase(addWishlist.fulfilled, (state, action) => { if (!state.some((x) => String(x.id) === String(action.payload.id))) state.push(action.payload); })
    .addCase(removeWishlist.fulfilled, (state, action) => state.filter((x) => String(x.id) !== String(action.payload))),
});
export default wishlistSlice.reducer;
