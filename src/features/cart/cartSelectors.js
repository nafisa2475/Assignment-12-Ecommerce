import { createSelector } from "@reduxjs/toolkit";

// Get cart items
export const selectCartItems = (state) =>
  state.cart.items;

// Calculate subtotal
export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
);

// Calculate tax (5%)
export const selectTax = createSelector(
  [selectSubtotal],
  (subtotal) => subtotal * 0.05
);

// Calculate discount (10%)
export const selectDiscount = createSelector(
  [selectSubtotal],
  (subtotal) => subtotal > 100 ? subtotal * 0.10 : 0
);

// Calculate final total
export const selectTotal = createSelector(
  [selectSubtotal, selectTax, selectDiscount],
  (subtotal, tax, discount) =>
    subtotal + tax - discount
);