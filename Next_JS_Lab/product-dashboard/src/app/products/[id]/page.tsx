"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonStyles } from "@/custom_components/Button";
import ErrorMessages from "@/custom_components/ErrorMessages";
import PriceStockForm from "@/custom_components/PriceStockForm";
import ProductSkeletons from "@/custom_components/ProductSkeletons";
import StatusPills from "@/custom_components/StatusPills";
import ToggleActiveButton from "@/custom_components/ToggleActiveButton";
import { api, getErrorMessages, isNotFoundError } from "@/lib/api";
import type { Product } from "@/types/product";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data.data);
      } catch (error) {
        setNotFound(isNotFoundError(error));
        setErrors(getErrorMessages(error));
      }
    }

    loadProduct();
  }, [id, reloadCount]); // changing reloadCount loads the product again

  return (
    <>
      {notFound && (
        <h1 className="text-2xl font-bold sm:text-3xl">Product not found</h1>
      )}
      <ErrorMessages messages={errors} />
      {!product && errors.length === 0 && <ProductSkeletons count={1} />}

      {product && (
        <>
          <h1 className="text-2xl font-bold sm:text-3xl">{product.name}</h1>
          <StatusPills product={product} />

          <div className="grid gap-6 lg:grid-cols-2">
            <ul className="space-y-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <li>ID: {product.id}</li>
              <li>Description: {product.description ?? "No description"}</li>
              <li>Price: ${Number(product.price).toFixed(2)}</li>
              <li>Stock: {product.stock}</li>
              <li>Category: {product.category}</li>
              <li>Status: {product.isActive ? "Active" : "Inactive"}</li>
              <li>Created: {new Date(product.createdAt).toLocaleString()}</li>
              <li>Updated: {new Date(product.updatedAt).toLocaleString()}</li>
            </ul>
            <PriceStockForm
              product={product}
              onUpdated={() => setReloadCount(reloadCount + 1)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/products/${product.id}/edit`}
              className={buttonStyles("primary")}
            >
              Edit
            </Link>
            <ToggleActiveButton productId={product.id} onToggled={setProduct} />
          </div>
        </>
      )}

      <Link
        href="/products"
        className="text-brand hover:underline dark:text-blue-400"
      >
        Back to products
      </Link>
    </>
  );
}
