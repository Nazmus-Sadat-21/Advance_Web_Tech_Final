"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import { api, getErrorMessages, isNotFoundError } from "@/lib/api";
import type { Product } from "@/types/product";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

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
  }, [id]);

  return (
    <>
      {notFound && <h1>Product not found</h1>}
      <ErrorMessages messages={errors} />
      {!product && errors.length === 0 && <p>Loading...</p>}

      {product && (
        <>
          <h1>{product.name}</h1>
          <ul>
            <li>ID: {product.id}</li>
            <li>Description: {product.description ?? "No description"}</li>
            <li>Price: ${Number(product.price).toFixed(2)}</li>
            <li>Stock: {product.stock}</li>
            <li>Category: {product.category}</li>
            <li>Status: {product.isActive ? "Active" : "Inactive"}</li>
            <li>Created: {new Date(product.createdAt).toLocaleString()}</li>
            <li>Updated: {new Date(product.updatedAt).toLocaleString()}</li>
          </ul>
          <Link href={`/products/${product.id}/edit`}>Edit</Link>
        </>
      )}

      <p>
        <Link href="/products">Back to products</Link>
      </p>
    </>
  );
}
