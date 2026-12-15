import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "../features/wishlistSlice";
import cartReducer from "../features/cartSlice";
import productReducer from "../features/productSlice";
import authReducer from "../features/authSlice";
import orderReducer from "../features/orderSlice";
import categoryReducer from "../features/categorySlice";

export const store = configureStore({
  reducer: { wishlist: wishlistReducer, cart: cartReducer, products: productReducer, auth: authReducer, orders: orderReducer, categories: categoryReducer },
});
