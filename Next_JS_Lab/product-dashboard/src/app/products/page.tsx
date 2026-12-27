"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";
import Button, { buttonStyles } from "@/custom_components/Button";
import ErrorMessages from "@/custom_components/ErrorMessages";
import InputField from "@/custom_components/InputField";
import ProductGrid from "@/custom_components/ProductGrid";
import ProductSkeletons from "@/custom_components/ProductSkeletons";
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold sm:text-3xl">Products</h1>
        <Link href="/products/new" className={buttonStyles("primary")}>
          Add Product
        </Link>
      </div>

      <form
        onSubmit={handleSearch}
        className="flex items-end gap-2 sm:max-w-md"
      >
        <InputField
          id="keyword"
          label="Search by name"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <Button type="submit">Search</Button>
      </form>

      <ul className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <li key={category}>
            <Link
              href={`/products/category/${encodeURIComponent(category)}`}
              className={buttonStyles("secondary")}
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>

      {loading && <ProductSkeletons />}
      {!loading && <ErrorMessages messages={errors} />}
      {!loading && errors.length === 0 && products.length === 0 && (
        <p>{search.text === "" ? "No products yet" : "No products found"}</p>
      )}
      {!loading && errors.length === 0 && (
        <ProductGrid products={products} onChange={setProducts} />
      )}
    </>
  );
}
