import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

export default async function ProductDetailsPage({
  params,
}: PageProps<"/products/[id]">) {
  // The id from the URL is a string, so convert it before comparing.
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <>
      <h1>{product.name}</h1>
      <ul>
        <li>ID: {product.id}</li>
        <li>Description: {product.description ?? "No description"}</li>
        <li>Price: ${product.price.toFixed(2)}</li>
        <li>Stock: {product.stock}</li>
        <li>Category: {product.category}</li>
        <li>Status: {product.isActive ? "Active" : "Inactive"}</li>
        <li>Created: {new Date(product.createdAt).toLocaleString()}</li>
        <li>Updated: {new Date(product.updatedAt).toLocaleString()}</li>
      </ul>
      <Link href="/products">Back to products</Link>
    </>
  );
}
