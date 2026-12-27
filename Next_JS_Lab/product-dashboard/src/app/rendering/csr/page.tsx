"use client";

import { useEffect, useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import ProductNames from "@/custom_components/ProductNames";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function CsrPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadedAt, setLoadedAt] = useState("");
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await api.get("/products");
        setProducts(response.data.data);
        setLoadedAt(new Date().toLocaleTimeString());
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">
        Client-Side Rendering (CSR)
      </h1>
      {loading && <p>Loading...</p>}
      <ErrorMessages messages={errors} />
      {loadedAt && (
        <p className="rounded-md bg-gray-200 px-4 py-2 text-sm dark:bg-gray-800">
          The browser got the data at: {loadedAt}
        </p>
      )}
      <ProductNames products={products} />
    </>
  );
}
