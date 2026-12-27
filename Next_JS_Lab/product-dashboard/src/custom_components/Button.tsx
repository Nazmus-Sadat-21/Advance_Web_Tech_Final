import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "danger";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary:
    "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600",
  danger: "bg-red-600 text-white hover:bg-red-800",
};

// Also used by links that should look like a button.
export function buttonStyles(variant: ButtonVariant) {
  return `inline-block cursor-pointer rounded-md px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]}`;
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
};

export default function Button({ variant = "primary", ...props }: ButtonProps) {
  return <button type="button" className={buttonStyles(variant)} {...props} />;
}
