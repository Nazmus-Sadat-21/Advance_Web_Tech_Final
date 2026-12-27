import Link from "next/link";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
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
    </article>
  );
}
