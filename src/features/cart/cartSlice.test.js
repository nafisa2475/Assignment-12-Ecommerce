import { describe, it, expect } from "vitest";

import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "./cartSlice";

describe("Cart Reducer Tests", () => {
  it("should add a product to cart", () => {
    const initialState = { items: [] };

    const product = {
      id: 1,
      title: "Test Product",
      price: 100,
    };

    const newState = cartReducer(
      initialState,
      addToCart(product)
    );

    expect(newState.items.length).toBe(1);
    expect(newState.items[0].quantity).toBe(1);
  });

  it("should update product quantity", () => {
    const initialState = {
      items: [
        { id: 1, title: "Test Product", price: 100, quantity: 1 },
      ],
    };

    const newState = cartReducer(
      initialState,
      updateQuantity({ id: 1, quantity: 3 })
    );

    expect(newState.items[0].quantity).toBe(3);
  });

  it("should remove a product from cart", () => {
    const initialState = {
      items: [
        { id: 1, title: "Test Product", price: 100, quantity: 1 },
      ],
    };

    const newState = cartReducer(
      initialState,
      removeFromCart(1)
    );

    expect(newState.items.length).toBe(0);
  });

  it("should clear the cart", () => {
    const initialState = {
      items: [
        { id: 1, title: "Test Product", price: 100, quantity: 1 },
      ],
    };

    const newState = cartReducer(
      initialState,
      clearCart()
    );

    expect(newState.items.length).toBe(0);
  });
});