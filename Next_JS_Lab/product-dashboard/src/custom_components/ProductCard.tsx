import Link from "next/link";
import DeleteButton from "@/custom_components/DeleteButton";
import ToggleActiveButton from "@/custom_components/ToggleActiveButton";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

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
    <article className={styles.card}>
      <h2 className={styles.title}>{product.name}</h2>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.description}>
        {product.description ?? "No description"}
      </p>
      <p>Price: ${Number(product.price).toFixed(2)}</p>
      <p>Stock: {product.stock}</p>
      <p>{product.isActive ? "Active" : "Inactive"}</p>
      <Link className={styles.link} href={`/products/${product.id}`}>
        View details
      </Link>
      <div>
        <ToggleActiveButton productId={product.id} onToggled={onToggled} />
        <DeleteButton product={product} onDeleted={onDeleted} />
      </div>
    </article>
  );
}
