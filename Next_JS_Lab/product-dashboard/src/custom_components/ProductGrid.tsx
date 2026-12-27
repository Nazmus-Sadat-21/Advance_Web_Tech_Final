"use client";

import ProductCard from "@/custom_components/ProductCard";
import type { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
  onChange: (products: Product[]) => void;
};

// Shows the cards and keeps the list up to date after a toggle or a delete.
export default function ProductGrid({ products, onChange }: ProductGridProps) {
  function handleToggled(updatedProduct: Product) {
    onChange(
      products.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
    );
  }

  function handleDeleted(productId: number) {
    onChange(products.filter((product) => product.id !== productId));
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onToggled={handleToggled}
          onDeleted={handleDeleted}
        />
      ))}
    </div>
  );
}
