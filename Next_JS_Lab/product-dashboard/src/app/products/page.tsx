"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import ProductCard from "@/custom_components/ProductCard";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [keyword, setKeyword] = useState(""); // text in the search box
  const [search, setSearch] = useState({ text: "" }); // last submitted search
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        if (search.text === "") {
          const response = await api.get("/products");
          const allProducts: Product[] = response.data.data;
          const categoryNames = allProducts.map((product) => product.category);
          setProducts(allProducts);
          setCategories([...new Set(categoryNames)]); // a Set removes duplicates
        } else {
          const response = await api.get("/products/search", {
            params: { keyword: search.text },
          });
          setProducts(response.data.data);
        }
        setErrors([]);
      } catch (error) {
        setErrors(getErrorMessages(error));
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [search]);

  function handleSearch(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setSearch({ text: keyword.trim() }); // runs the effect above again
  }

  return (
    <>
      <h1>Products</h1>
      <Link href="/products/new">Add Product</Link>

      <form onSubmit={handleSearch}>
        <label htmlFor="keyword">Search by name </label>
        <input
          id="keyword"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <ul>
        {categories.map((category) => (
          <li key={category}>
            <Link href={`/products/category/${encodeURIComponent(category)}`}>
              {category}
            </Link>
          </li>
        ))}
      </ul>

      {loading && <p>Loading...</p>}
      {!loading && <ErrorMessages messages={errors} />}
      {!loading && errors.length === 0 && products.length === 0 && (
        <p>{search.text === "" ? "No products yet" : "No products found"}</p>
      )}
      {!loading && errors.length === 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
