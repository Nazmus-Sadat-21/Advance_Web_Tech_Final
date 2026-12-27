"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import ProductCard from "@/custom_components/ProductCard";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  // "Home Furniture" arrives as "Home%20Furniture", so decode it first.
  const category = decodeURIComponent(params.category);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get(
          `/products/category/${encodeURIComponent(category)}`,
        );
        setProducts(response.data.data);
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [category]);

  return (
    <>
      <h1>{category}</h1>
      <Link href="/products">Back to products</Link>

      <ErrorMessages messages={errors} />
      {loading && <p>Loading...</p>}
      {!loading && errors.length === 0 && products.length === 0 && (
        <p>No products in this category</p>
      )}
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
