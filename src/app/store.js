import { configureStore } from "@reduxjs/toolkit";

import productReducer from "../features/products/productSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";

import loggerMiddleware from "./loggerMiddleware";

// Load saved data
const savedData = JSON.parse(
  localStorage.getItem("shopEaseData") || "{}"
);

export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },

  preloadedState: {
    cart: savedData.cart,
    auth: savedData.auth,
    orders: savedData.orders,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

// Save data in Local Storage
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "shopEaseData",
    JSON.stringify({
      cart: state.cart,
      auth: state.auth,
      orders: state.orders,
    })
  );
});