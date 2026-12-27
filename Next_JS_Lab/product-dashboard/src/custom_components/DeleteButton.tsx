"use client";

import { useState } from "react";
import Button from "@/custom_components/Button";
import ErrorMessages from "@/custom_components/ErrorMessages";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

type DeleteButtonProps = {
  product: Product;
  onDeleted: (productId: number) => void;
};

export default function DeleteButton({
  product,
  onDeleted,
}: DeleteButtonProps) {
  const [deleting, setDeleting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  async function handleDelete() {
    if (!window.confirm(`Delete "${product.name}"?`)) {
      return;
    }

    setDeleting(true);
    try {
      await api.delete(`/products/${product.id}`);
      onDeleted(product.id);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <Button variant="danger" onClick={handleDelete} disabled={deleting}>
        Delete
      </Button>
      <ErrorMessages messages={errors} />
    </>
  );
}
