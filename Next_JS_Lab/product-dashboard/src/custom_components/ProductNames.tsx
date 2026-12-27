import type { Product } from "@/types/product";

type ProductNamesProps = {
  products: Product[];
};

export default function ProductNames({ products }: ProductNamesProps) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}
