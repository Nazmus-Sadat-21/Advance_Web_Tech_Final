"use client";

import { type FormEvent, useState } from "react";
import Button from "@/custom_components/Button";
import ErrorMessages from "@/custom_components/ErrorMessages";
import InputField from "@/custom_components/InputField";
import { api, getErrorMessages, hasFieldError } from "@/lib/api";
import type { Product } from "@/types/product";

type PriceStockFormProps = {
  product: Product;
  onUpdated: () => void;
};

export default function PriceStockForm({
  product,
  onUpdated,
}: PriceStockFormProps) {
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      await api.patch(`/products/${product.id}`, {
        price: Number(price),
        stock: Number(stock),
      });
      setErrors([]);
      onUpdated();
    } catch (error) {
      setErrors(getErrorMessages(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900"
    >
      <h2 className="text-lg font-semibold">Update price and stock</h2>
      <ErrorMessages messages={errors} />
      <InputField
        id="price"
        label="Price"
        invalid={hasFieldError(errors, "price")}
        type="number"
        step="0.01"
        required
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />
      <InputField
        id="stock"
        label="Stock"
        invalid={hasFieldError(errors, "stock")}
        type="number"
        required
        value={stock}
        onChange={(event) => setStock(event.target.value)}
      />
      <Button type="submit" disabled={saving}>
        {saving ? "Updating..." : "Update"}
      </Button>
    </form>
  );
}
