import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProductLearningDetails } from "@/components/storefront/product/ProductLearningDetails";
import { SHOP_PRODUCTS } from "@/components/storefront/shop/shop-data";

describe("product understanding", () => {
  it("shows learning, safety, age, availability, and delivery facts", () => {
    const product = SHOP_PRODUCTS[0]!;
    render(<ProductLearningDetails product={product} />);
    expect(screen.getByRole("heading", { name: "Learning objectives" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Safety guidance" })).toBeInTheDocument();
    expect(screen.getByText(product.age)).toBeInTheDocument();
    expect(screen.getByText(`${product.stock} in stock`)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Delivery guidance" })).toBeInTheDocument();
  });
});
