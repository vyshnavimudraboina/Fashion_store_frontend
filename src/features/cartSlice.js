import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { cartAPI } from "../services/api";

const message = (error, fallback) => error.response?.data?.message || error.message || fallback;
const normalize = (row) => ({ ...(row.product || {}), ...row, id: row.productId ?? row.product?.id ?? row.id, recordId: row.id, quantity: Number(row.quantity || 1) });

export const fetchCart = createAsyncThunk("cart/fetch", async (userEmail, { rejectWithValue }) => {
  try {
    if (!userEmail) return [];
    const { data } = await cartAPI.getByUser(userEmail);
    return (Array.isArray(data) ? data : []).map(normalize);
  } catch (error) { return rejectWithValue(message(error, "Could not load cart from API")); }
});
export const addToCart = createAsyncThunk("cart/add", async ({ product, quantity = 1, userEmail }, { rejectWithValue }) => {
  try {
    if (!userEmail) throw new Error("Please log in to save your cart.");
    const { data } = await cartAPI.getByUser(userEmail);
    const existing = data.find((row) => String(row.productId) === String(product.id));
    if (existing) {
      const updated = await cartAPI.update(existing.id, { quantity: Number(existing.quantity || 1) + Number(quantity || 1) });
      return normalize({ ...existing, ...updated.data, product });
    }
    const created = await cartAPI.add({ userEmail, productId: product.id, product, quantity: Math.max(1, Number(quantity) || 1) });
    return normalize({ ...created.data, product });
  } catch (error) { return rejectWithValue(message(error, "Could not save cart item")); }
});
export const updateQuantity = createAsyncThunk("cart/updateQuantity", async ({ id, quantity, userEmail }, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.getByUser(userEmail);
    const row = data.find((item) => String(item.productId) === String(id));
    if (!row) throw new Error("Cart item not found in database.");
    if (quantity <= 0) { await cartAPI.remove(row.id); return { id, removed: true }; }
    const response = await cartAPI.update(row.id, { quantity: Number(quantity) });
    return { ...normalize({ ...row, ...response.data }), id };
  } catch (error) { return rejectWithValue(message(error, "Could not update cart")); }
});
export const removeFromCart = createAsyncThunk("cart/remove", async ({ id, userEmail }, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.getByUser(userEmail);
    const row = data.find((item) => String(item.productId) === String(id));
    if (row) await cartAPI.remove(row.id);
    return id;
  } catch (error) { return rejectWithValue(message(error, "Could not remove cart item")); }
});
export const clearCart = createAsyncThunk("cart/clear", async (userEmail, { rejectWithValue }) => {
  try {
    const { data } = await cartAPI.getByUser(userEmail);
    await Promise.all(data.map((row) => cartAPI.remove(row.id)));
    return true;
  } catch (error) { return rejectWithValue(message(error, "Could not clear cart")); }
});

const cartSlice = createSlice({
  name: "cart", initialState: [], reducers: {},
  extraReducers: (builder) => builder
    .addCase(fetchCart.fulfilled, (_, action) => action.payload)
    .addCase(addToCart.fulfilled, (state, action) => { const i = state.findIndex((x) => String(x.id) === String(action.payload.id)); if (i >= 0) state[i] = action.payload; else state.push(action.payload); })
    .addCase(updateQuantity.fulfilled, (state, action) => { if (action.payload.removed) return state.filter((x) => String(x.id) !== String(action.payload.id)); const i = state.findIndex((x) => String(x.id) === String(action.payload.id)); if (i >= 0) state[i] = action.payload; })
    .addCase(removeFromCart.fulfilled, (state, action) => state.filter((x) => String(x.id) !== String(action.payload)))
    .addCase(clearCart.fulfilled, () => []),
});
export default cartSlice.reducer;
