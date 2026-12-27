"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import ProductForm from "@/custom_components/ProductForm";
import ProductSkeletons from "@/custom_components/ProductSkeletons";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";
import type { ProductFormValues } from "@/types/product-form";

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loadErrors, setLoadErrors] = useState<string[]>([]);
  const [saveErrors, setSaveErrors] = useState<string[]>([]);

  useEffect(() => {
    async function loadProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data.data);
      } catch (error) {
        setLoadErrors(getErrorMessages(error));
      }
    }

    loadProduct();
  }, [id]);

  async function replaceProduct(values: ProductFormValues) {
    try {
      // PUT replaces the product, so every editable field is sent.
      await api.put(`/products/${id}`, {
        name: values.name.trim(),
        description: values.description.trim() || null,
        price: Number(values.price),
        stock: Number(values.stock),
        category: values.category.trim(),
        isActive: values.isActive,
      });
      router.push(`/products/${id}`);
    } catch (error) {
      setSaveErrors(getErrorMessages(error));
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Edit Product</h1>
      <ErrorMessages messages={loadErrors} />
      {!product && loadErrors.length === 0 && <ProductSkeletons count={1} />}

      {product && (
        <ProductForm
          initialValues={{
            name: product.name,
            description: product.description ?? "",
            price: String(product.price),
            stock: String(product.stock),
            category: product.category,
            isActive: product.isActive,
          }}
          onSubmit={replaceProduct}
          errors={saveErrors}
        />
      )}
      <Link
        href={`/products/${id}`}
        className="text-brand hover:underline dark:text-blue-400"
      >
        Back to details
      </Link>
    </>
  );
}
