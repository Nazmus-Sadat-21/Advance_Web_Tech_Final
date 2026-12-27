import type { ComponentProps } from "react";

export function inputStyles(invalid: boolean) {
  const borderColor = invalid
    ? "border-red-500"
    : "border-gray-300 dark:border-gray-600";
  return `w-full rounded-md border bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800 dark:focus:ring-blue-400 ${borderColor}`;
}

type InputFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  invalid?: boolean;
};

export default function InputField({
  id,
  label,
  invalid = false,
  ...props
}: InputFieldProps) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={invalid}
        className={inputStyles(invalid)}
        {...props}
      />
    </div>
  );
}
