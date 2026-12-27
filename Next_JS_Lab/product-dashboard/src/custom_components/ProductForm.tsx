"use client";

import { type FormEvent, useState } from "react";
import Button from "@/custom_components/Button";
import ErrorMessages from "@/custom_components/ErrorMessages";
import InputField, { inputStyles } from "@/custom_components/InputField";
import { hasFieldError } from "@/lib/api";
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
  function updateField(
    field: keyof ProductFormValues,
    value: string | boolean,
  ) {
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
    <form onSubmit={handleSubmit} noValidate className="max-w-xl space-y-4">
      <ErrorMessages messages={errors} />

      <InputField
        id="name"
        label="Name"
        invalid={hasFieldError(errors, "name")}
        value={values.name}
        onChange={(event) => updateField("name", event.target.value)}
      />
      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium">
          Description (optional)
        </label>
        <textarea
          id="description"
          rows={3}
          className={inputStyles(hasFieldError(errors, "description"))}
          value={values.description}
          onChange={(event) => updateField("description", event.target.value)}
        />
      </div>
      <InputField
        id="price"
        label="Price"
        type="number"
        step="0.01"
        invalid={hasFieldError(errors, "price")}
        value={values.price}
        onChange={(event) => updateField("price", event.target.value)}
      />
      <InputField
        id="stock"
        label="Stock (optional)"
        type="number"
        invalid={hasFieldError(errors, "stock")}
        value={values.stock}
        onChange={(event) => updateField("stock", event.target.value)}
      />
      <InputField
        id="category"
        label="Category"
        invalid={hasFieldError(errors, "category")}
        value={values.category}
        onChange={(event) => updateField("category", event.target.value)}
      />
      <div className="flex items-center gap-2">
        <input
          id="isActive"
          type="checkbox"
          className="size-4 accent-brand"
          checked={values.isActive}
          onChange={(event) => updateField("isActive", event.target.checked)}
        />
        <label htmlFor="isActive" className="text-sm font-medium">
          Active
        </label>
      </div>

      <Button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save"}
      </Button>
    </form>
  );
}
