"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProductForm from "@/custom_components/ProductForm";
import { api, getErrorMessages } from "@/lib/api";
import type { ProductFormValues } from "@/types/product-form";

const emptyValues: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
  isActive: true,
};

export default function NewProductPage() {
  const router = useRouter();
  const [errors, setErrors] = useState<string[]>([]);

  async function createProduct(values: ProductFormValues) {
    try {
      await api.post("/products", {
        name: values.name.trim(),
        price: Number(values.price),
        category: values.category.trim(),
        isActive: values.isActive,
        // Axios leaves out undefined fields, so empty optional fields are not sent.
        description: values.description.trim() || undefined,
        stock: values.stock === "" ? undefined : Number(values.stock),
      });
      router.push("/products");
    } catch (error) {
      setErrors(getErrorMessages(error));
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Add Product</h1>
      <ProductForm
        initialValues={emptyValues}
        onSubmit={createProduct}
        errors={errors}
      />
      <Link
        href="/products"
        className="text-brand hover:underline dark:text-blue-400"
      >
        Back to products
      </Link>
    </>
  );
}
