"use client";

import { type FormEvent, useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import { api, getErrorMessages } from "@/lib/api";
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
    <form onSubmit={handleSubmit}>
      <h2>Update price and stock</h2>
      <ErrorMessages messages={errors} />
      <label htmlFor="price">Price </label>
      <input
        id="price"
        type="number"
        step="0.01"
        required
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />
      <label htmlFor="stock">Stock </label>
      <input
        id="stock"
        type="number"
        required
        value={stock}
        onChange={(event) => setStock(event.target.value)}
      />
      <button type="submit" disabled={saving}>
        {saving ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
