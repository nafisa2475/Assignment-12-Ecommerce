import { describe, it, expect } from "vitest";

import {
  selectSubtotal,
  selectTax,
  selectDiscount,
  selectTotal,
} from "./cartSelectors";

const mockState = {
  cart: {
    items: [
      { id: 1, price: 50, quantity: 2 },
      { id: 2, price: 100, quantity: 1 },
    ],
  },
};

describe("Cart Selector Tests", () => {
  it("should calculate subtotal correctly", () => {
    expect(selectSubtotal(mockState)).toBe(200);
  });

  it("should calculate 5% tax correctly", () => {
    expect(selectTax(mockState)).toBe(10);
  });

  it("should calculate 10% discount correctly", () => {
    expect(selectDiscount(mockState)).toBe(20);
  });

  it("should calculate final total correctly", () => {
    expect(selectTotal(mockState)).toBe(190);
  });
});