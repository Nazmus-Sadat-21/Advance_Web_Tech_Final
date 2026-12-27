import type { Product } from "@/types/product";

const LOW_STOCK_LIMIT = 10;
const pillStyles = "rounded-full px-2.5 py-0.5 text-xs font-medium";

type StatusPillsProps = {
  product: Product;
};

export default function StatusPills({ product }: StatusPillsProps) {
  const activeStyles = product.isActive
    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    : "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200";

  return (
    <div className="flex flex-wrap gap-2">
      <span className={`${pillStyles} ${activeStyles}`}>
        {product.isActive ? "Active" : "Inactive"}
      </span>
      {product.stock < LOW_STOCK_LIMIT && (
        <span
          className={`${pillStyles} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`}
        >
          Low stock
        </span>
      )}
    </div>
  );
}
