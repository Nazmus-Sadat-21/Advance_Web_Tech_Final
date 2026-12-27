import Link from "next/link";
import DeleteButton from "@/custom_components/DeleteButton";
import StatusPills from "@/custom_components/StatusPills";
import ToggleActiveButton from "@/custom_components/ToggleActiveButton";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  onToggled: (updatedProduct: Product) => void;
  onDeleted: (productId: number) => void;
};

export default function ProductCard({
  product,
  onToggled,
  onDeleted,
}: ProductCardProps) {
  return (
    <article
      className={`flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 ${product.isActive ? "" : "opacity-70"}`}
    >
      <div>
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {product.category}
        </p>
      </div>
      <StatusPills product={product} />
      <p className="text-sm">{product.description ?? "No description"}</p>
      <p className="text-xl font-bold text-brand dark:text-blue-400">
        ${Number(product.price).toFixed(2)}
      </p>
      <p className="text-sm">Stock: {product.stock}</p>
      <Link
        href={`/products/${product.id}`}
        className="text-brand hover:underline dark:text-blue-400"
      >
        View details
      </Link>
      <div className="mt-auto flex flex-wrap gap-2">
        <ToggleActiveButton productId={product.id} onToggled={onToggled} />
        <DeleteButton product={product} onDeleted={onDeleted} />
      </div>
    </article>
  );
}
