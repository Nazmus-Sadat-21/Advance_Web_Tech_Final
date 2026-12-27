"use client";

import { type FormEvent, useState } from "react";
import ErrorMessages from "@/custom_components/ErrorMessages";
import type { ProductFormValues } from "@/types/product-form";

type ProductFormProps = {
  initialValues: ProductFormValues;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  errors: string[];
};

export default function ProductForm({
  initialValues,
  onSubmit,
  errors,
}: ProductFormProps) {
  const [values, setValues] = useState(initialValues);
  const [saving, setSaving] = useState(false);

  // Changes one field and keeps the others.
  function updateField(field: keyof ProductFormValues, value: string | boolean) {
    setValues({ ...values, [field]: value });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    await onSubmit(values);
    setSaving(false);
  }

  // noValidate: the backend checks the values and we show its messages.
  return (
    <form onSubmit={handleSubmit} noValidate>
      <ErrorMessages messages={errors} />

      <p>
        <label htmlFor="name">Name </label>
        <input
          id="name"
          value={values.name}
          onChange={(event) => updateField("name", event.target.value)}
        />
      </p>
      <p>
        <label htmlFor="description">Description (optional) </label>
        <textarea
          id="description"
          value={values.description}
          onChange={(event) => updateField("description", event.target.value)}
        />
      </p>
      <p>
        <label htmlFor="price">Price </label>
        <input
          id="price"
          type="number"
          step="0.01"
          value={values.price}
          onChange={(event) => updateField("price", event.target.value)}
        />
      </p>
      <p>
        <label htmlFor="stock">Stock (optional) </label>
        <input
          id="stock"
          type="number"
          value={values.stock}
          onChange={(event) => updateField("stock", event.target.value)}
        />
      </p>
      <p>
        <label htmlFor="category">Category </label>
        <input
          id="category"
          value={values.category}
          onChange={(event) => updateField("category", event.target.value)}
        />
      </p>
      <p>
        <label htmlFor="isActive">Active </label>
        <input
          id="isActive"
          type="checkbox"
          checked={values.isActive}
          onChange={(event) => updateField("isActive", event.target.checked)}
        />
      </p>

      <button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
