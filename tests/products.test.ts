import { describe, it, expect } from "vitest";
import { products, getLatestProducts } from "@/app/data/products";

describe("products data", () => {
  it("every product has a unique id and integer PKR price", () => {
    const ids = new Set(products.map((p) => p.id));
    expect(ids.size).toBe(products.length);
    for (const product of products) {
      expect(Number.isInteger(product.price)).toBe(true);
      expect(product.price).toBeGreaterThan(0);
      expect(product.currency).toBe('PKR');
    }
  });

  it("getLatestProducts returns the newest items first", () => {
    const latest = getLatestProducts(3);
    expect(latest).toHaveLength(3);
    expect(latest[0].id).toBe(Math.max(...products.map((p) => p.id)));
    const ids = latest.map((p) => p.id);
    expect([...ids].sort((a, b) => b - a)).toEqual(ids);
  });
});