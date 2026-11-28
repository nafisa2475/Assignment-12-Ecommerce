import { describe, it, expect, vi } from "vitest";
import { configureStore } from "@reduxjs/toolkit";
import axios from "axios";

import productReducer, { fetchProducts } from "./productSlice";

vi.mock("axios");

describe("Product Async Tests", () => {
  it("should fetch products successfully", async () => {
    const mockProducts = [
      { id: 1, title: "Test Product", price: 100 },
      { id: 2, title: "Another Product", price: 200 },
    ];

    axios.get.mockResolvedValue({
      data: mockProducts,
    });

    const store = configureStore({
      reducer: {
        products: productReducer,
      },
    });

    await store.dispatch(fetchProducts());

    const state = store.getState().products;

    expect(state.status).toBe("succeeded");
    expect(state.ids.length).toBe(2);
    expect(state.entities[1].title).toBe("Test Product");
  });
});