"use client";

import { useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import { api, getErrorMessages } from "@/lib/api";
import type { Product } from "@/types/product";

type ToggleActiveButtonProps = {
  productId: number;
  onToggled: (updatedProduct: Product) => void;
};

export default function ToggleActiveButton({
  productId,
  onToggled,
}: ToggleActiveButtonProps) {
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  async function handleToggle() {
    setSaving(true);
    try {
      const response = await api.patch(`/products/${productId}/toggle`);
      setErrors([]);
      onToggled(response.data.data);
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button type="button" onClick={handleToggle} disabled={saving}>
        Toggle Active
      </button>
      <ErrorMessages messages={errors} />
    </>
  );
}
